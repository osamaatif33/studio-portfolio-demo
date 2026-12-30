// Publishing goes through GitHub: the admin commits the content files to the
// source branch, and the repository's Pages workflow rebuilds the site from
// them. The token is the only credential, and it stays on this device.

export const repo = {
  owner: "osamaatif33",
  name: "studio-portfolio-demo",
  branch: "main",
  live: "https://osamaatif33.github.io/studio-portfolio-demo/",
};

const API = "https://api.github.com";
const base = `/repos/${repo.owner}/${repo.name}`;

async function request(token, path, init = {}) {
  const response = await fetch(`${API}${path}`, {
    ...init,
    headers: {
      Accept: "application/vnd.github+json",
      Authorization: `Bearer ${token}`,
      "X-GitHub-Api-Version": "2022-11-28",
      ...(init.body ? { "Content-Type": "application/json" } : {}),
    },
  });
  if (!response.ok) {
    let message = `GitHub refused the request (${response.status}).`;
    try {
      const body = await response.json();
      if (body?.message) message = `${body.message} (${response.status})`;
    } catch (error) {
      /* keep the status message */
    }
    const failure = new Error(message);
    failure.status = response.status;
    throw failure;
  }
  return response.status === 204 ? null : response.json();
}

export function toBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let index = 0; index < bytes.length; index += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(index, index + chunk));
  }
  return btoa(binary);
}

export const utf8ToBase64 = (text) => toBase64(new TextEncoder().encode(text));

export async function verifyToken(token) {
  const user = await request(token, "/user");
  const info = await request(token, base);
  return {
    login: user.login,
    name: user.name || user.login,
    canPush: Boolean(info.permissions?.push),
    repository: info.full_name,
  };
}

// One commit carrying every changed file, so the site rebuilds once.
export async function publishFiles(token, files, message) {
  const ref = await request(token, `${base}/git/ref/heads/${repo.branch}`);
  const headSha = ref.object.sha;
  const head = await request(token, `${base}/git/commits/${headSha}`);
  const entries = [];
  for (const file of files) {
    if (file.base64) {
      const blob = await request(token, `${base}/git/blobs`, {
        method: "POST",
        body: JSON.stringify({ content: file.base64, encoding: "base64" }),
      });
      entries.push({ path: file.path, mode: "100644", type: "blob", sha: blob.sha });
    } else {
      entries.push({ path: file.path, mode: "100644", type: "blob", content: file.content });
    }
  }
  const tree = await request(token, `${base}/git/trees`, {
    method: "POST",
    body: JSON.stringify({ base_tree: head.tree.sha, tree: entries }),
  });
  const commit = await request(token, `${base}/git/commits`, {
    method: "POST",
    body: JSON.stringify({ message, tree: tree.sha, parents: [headSha] }),
  });
  await request(token, `${base}/git/refs/heads/${repo.branch}`, {
    method: "PATCH",
    body: JSON.stringify({ sha: commit.sha, force: false }),
  });
  return {
    sha: commit.sha,
    commitUrl: `https://github.com/${repo.owner}/${repo.name}/commit/${commit.sha}`,
    actionsUrl: `https://github.com/${repo.owner}/${repo.name}/actions`,
  };
}

export async function runForCommit(token, sha) {
  try {
    const runs = await request(token, `${base}/actions/runs?head_sha=${sha}&per_page=5`);
    const run = runs.workflow_runs?.[0];
    if (!run) return null;
    return {
      status: run.status,
      conclusion: run.conclusion,
      url: run.html_url,
      title: run.display_title || run.name,
    };
  } catch (error) {
    return null;
  }
}

export async function liveBuildSha() {
  const response = await fetch(`${repo.live}index.html?build=${Date.now()}`, { cache: "no-store" });
  if (!response.ok) return "";
  const html = await response.text();
  const match = html.match(/<meta name="build-sha" content="([^"]+)"/);
  return match ? match[1] : "";
}
