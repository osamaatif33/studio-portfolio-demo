"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import siteSeed from "../../content/site.json";
import copySeed from "../../content/copy.json";
import projectsSeed from "../../content/projects.json";
import sectionsSeed from "../../content/sections.json";
import { asset } from "@/lib/site";
import { repo, verifyToken, publishFiles, runForCommit, liveBuildSha, toBase64 } from "@/lib/admin/github";
import { prepareImage, slugify, stamp } from "@/lib/admin/images";
import { GROUPS, labelFor, CATEGORY_LABELS } from "@/lib/admin/labels";
import "./admin.css";

const TOKEN_KEY = "karim-admin-token-v1";
const DRAFT_KEY = "karim-admin-draft-v1";

const TABS = [
  { key: "overview", label: "نظرة عامة", num: "01" },
  { key: "text", label: "النصوص", num: "02" },
  { key: "projects", label: "المشاريع", num: "03" },
  { key: "sections", label: "الأقسام والشعارات", num: "04" },
  { key: "social", label: "السوشيال ميديا", num: "05" },
  { key: "identity", label: "البيانات والصورة", num: "06" },
  { key: "publish", label: "النشر", num: "07" },
];

const LIST_LABELS = {
  projects: "مشاريع الهوية وملفات الشركات",
  posters: "منشورات التواصل",
  realEstate: "بوسترات العقارات",
  reels: "ريلز العقارات",
};

const clone = (value) => JSON.parse(JSON.stringify(value));
const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
const kb = (bytes) => `${Math.round((bytes || 0) / 1024)} كيلو`;

const seedDoc = () => ({
  site: clone(siteSeed),
  copy: clone(copySeed),
  projects: clone(projectsSeed.projects),
  posters: clone(projectsSeed.posters),
  realEstate: clone(projectsSeed.realEstate),
  reels: clone(projectsSeed.reels),
  sections: clone(sectionsSeed),
});

const serialize = (doc) => ({
  "content/site.json": `${JSON.stringify(doc.site, null, 2)}\n`,
  "content/copy.json": `${JSON.stringify(doc.copy, null, 2)}\n`,
  "content/projects.json": `${JSON.stringify(
    { projects: doc.projects, posters: doc.posters, realEstate: doc.realEstate, reels: doc.reels },
    null,
    2
  )}\n`,
  "content/sections.json": `${JSON.stringify(doc.sections, null, 2)}\n`,
});

// Immutable write to a nested path, so one field change re-renders cleanly.
function setPath(root, path, value) {
  if (path.length === 0) return value;
  const [head, ...rest] = path;
  if (Array.isArray(root)) {
    const next = root.slice();
    next[head] = setPath(root[head], rest, value);
    return next;
  }
  return { ...root, [head]: setPath(root?.[head], rest, value) };
}

const commitMessage = (files, images) => {
  const names = files.map((path) => path.replace("content/", ""));
  const parts = [...names];
  if (images.length) parts.push(`${images.length} image${images.length > 1 ? "s" : ""}`);
  return `Admin dashboard: update ${parts.join(", ")}`;
};

function Login({ onSignedIn }) {
  const [value, setValue] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  const submit = async (event) => {
    event.preventDefault();
    const token = value.trim();
    if (!token) return;
    setBusy(true);
    setError("");
    try {
      const account = await verifyToken(token);
      if (!account.canPush) throw new Error("التوكن لا يملك صلاحية الكتابة على المستودع.");
      onSignedIn(token, account);
    } catch (failure) {
      setError(failure.message || "تعذّر التحقق من التوكن.");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="adm-login" dir="rtl">
      <form className="adm-login-card" onSubmit={submit}>
        <div className="adm-brand">
          <img src={asset("/logo-mark.png")} alt="" />
          <div>
            <strong>KARIM EZZ</strong>
            <span>لوحة التحكم</span>
          </div>
        </div>
        <h1>الدخول إلى لوحة التحكم</h1>
        <p>
          اللوحة تعدّل محتوى الموقع مباشرة على مستودع GitHub، ثم يعيد GitHub بناء الموقع ونشره.
          الدخول يحتاج توكن وصول شخصي من حساب <b>osamaatif33</b>، ويُحفظ على هذا الجهاز فقط.
        </p>
        <ol>
          <li>
            افتح <a href="https://github.com/settings/tokens" target="_blank" rel="noreferrer">github.com/settings/tokens</a>{" "}
            من حساب صاحب الموقع.
          </li>
          <li>أنشئ توكن جديد من نوع classic بصلاحية <b>repo</b>.</li>
          <li>الصق التوكن هنا مرة واحدة؛ سيُحفظ في هذا المتصفح.</li>
        </ol>
        <label className="adm-lang">
          <span>التوكن</span>
          <input
            className="adm-input"
            dir="ltr"
            type="password"
            autoComplete="off"
            placeholder="ghp_..."
            value={value}
            onChange={(event) => setValue(event.target.value)}
          />
        </label>
        <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
          <button className="adm-btn is-primary" type="submit" disabled={busy || !value.trim()}>
            {busy ? "جارٍ التحقق…" : "دخول"}
          </button>
          <a className="adm-btn" href={repo.live} target="_blank" rel="noreferrer">
            فتح الموقع ↗
          </a>
        </div>
        {error ? <div className="adm-error">{error}</div> : null}
      </form>
    </div>
  );
}

function ValueInput({ value, onChange }) {
  if (Array.isArray(value)) return <ListInput value={value} onChange={onChange} />;
  if (typeof value === "string") {
    const long = value.length > 46;
    return long ? (
      <textarea
        className="adm-area"
        rows={Math.min(7, Math.max(2, Math.ceil(value.length / 68)))}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    ) : (
      <input className="adm-input" value={value} onChange={(event) => onChange(event.target.value)} />
    );
  }
  return null;
}

function ListInput({ value, onChange }) {
  const nested = value.length > 0 && Array.isArray(value[0]);
  if (nested) {
    return (
      <div className="adm-list">
        {value.map((row, index) => (
          <div className="adm-group" key={index}>
            <div className="adm-group-head">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <button type="button" className="adm-icon" onClick={() => onChange(value.filter((_, i) => i !== index))}>
                ×
              </button>
            </div>
            {row.map((cell, cellIndex) => (
              <textarea
                key={cellIndex}
                className="adm-area"
                rows={cellIndex === 0 ? 1 : 3}
                value={cell}
                onChange={(event) =>
                  onChange(
                    value.map((item, i) =>
                      i === index ? item.map((c, j) => (j === cellIndex ? event.target.value : c)) : item
                    )
                  )
                }
              />
            ))}
          </div>
        ))}
        <button type="button" className="adm-add" onClick={() => onChange([...value, value[0].map(() => "")])}>
          + إضافة
        </button>
      </div>
    );
  }
  return (
    <div className="adm-list">
      {value.map((item, index) => (
        <div className="adm-list-row" key={index}>
          {item.length > 70 ? (
            <textarea
              className="adm-area"
              rows={3}
              value={item}
              onChange={(event) => onChange(value.map((v, i) => (i === index ? event.target.value : v)))}
            />
          ) : (
            <input
              className="adm-input"
              value={item}
              onChange={(event) => onChange(value.map((v, i) => (i === index ? event.target.value : v)))}
            />
          )}
          <button type="button" className="adm-icon" onClick={() => onChange(value.filter((_, i) => i !== index))}>
            ×
          </button>
        </div>
      ))}
      <button type="button" className="adm-add" onClick={() => onChange([...value, ""])}>
        + إضافة سطر
      </button>
    </div>
  );
}

function FieldRow({ path, label, enValue, arValue, onChange }) {
  return (
    <div className="adm-field">
      <div className="adm-field-label">
        <span>{label}</span>
        <code>{path}</code>
      </div>
      <div className="adm-pair">
        <div className="adm-lang">
          <span>English</span>
          <ValueInput value={enValue} onChange={(next) => onChange("en", next)} />
        </div>
        <div className="adm-lang">
          <span>عربي</span>
          <ValueInput value={arValue} onChange={(next) => onChange("ar", next)} />
        </div>
      </div>
    </div>
  );
}

function CopyEditor({ doc, update }) {
  return (
    <>
      <div className="adm-banner">
        كل نص في الموقع له نسختان: الإنجليزية والعربية. التعديل هنا يظهر في الموقع بعد النشر.
      </div>
      {GROUPS.map((group) => {
        const en = doc.copy.en?.[group.key];
        if (typeof en === "string") {
          return (
            <section className="adm-card" key={group.key}>
              <header>
                <h2>{group.label}</h2>
                <small>{group.hint}</small>
              </header>
              <FieldRow
                path={group.key}
                label={labelFor(group.key)}
                enValue={doc.copy.en[group.key]}
                arValue={doc.copy.ar?.[group.key]}
                onChange={(lang, next) => update(["copy", lang, group.key], next)}
              />
            </section>
          );
        }
        if (!en) return null;
        return (
          <section className="adm-card" key={group.key}>
            <header>
              <h2>{group.label}</h2>
              <small>{group.hint}</small>
            </header>
            {Object.keys(en).map((key) => {
              const path = `${group.key}.${key}`;
              return (
                <FieldRow
                  key={path}
                  path={path}
                  label={labelFor(path)}
                  enValue={en[key]}
                  arValue={doc.copy.ar?.[group.key]?.[key]}
                  onChange={(lang, next) => update(["copy", lang, group.key, key], next)}
                />
              );
            })}
          </section>
        );
      })}
    </>
  );
}

function Overview({ doc, account, changed, uploads, phase, onTab }) {
  const images = doc.projects.concat(doc.posters, doc.realEstate).reduce((total, item) => total + (item.gallery?.length || 0), 0);
  return (
    <>
      <div className="adm-card">
        <header>
          <h2>ملخص الموقع</h2>
          <small>كل ما تراه هنا يُعدَّل من هذه اللوحة</small>
        </header>
        <div className="adm-stats">
          <div className="adm-stat">
            <b>{doc.projects.length}</b>
            <span>مشاريع هوية وملفات شركات</span>
          </div>
          <div className="adm-stat">
            <b>{doc.posters.length}</b>
            <span>حملات منشورات تواصل</span>
          </div>
          <div className="adm-stat">
            <b>{doc.realEstate.length + doc.reels.length}</b>
            <span>أعمال عقارية (بوسترات + ريلز)</span>
          </div>
          <div className="adm-stat">
            <b>{doc.sections.logoBoards.length}</b>
            <span>شعارات في قسم اللوجو</span>
          </div>
          <div className="adm-stat">
            <b>{images}</b>
            <span>صورة داخل صفحات المشاريع</span>
          </div>
          <div className="adm-stat">
            <b>{doc.site.connect.length}</b>
            <span>روابط سوشيال ميديا</span>
          </div>
        </div>
      </div>

      <div className="adm-card">
        <header>
          <h2>كيف تعمل اللوحة</h2>
          <small>ثلاث خطوات</small>
        </header>
        <ol className="adm-steps">
          <li>
            <b>عدّل</b> ما تريد: النصوص، المشاريع، الصورة الشخصية، روابط السوشيال، أو أسماء الأقسام.
          </li>
          <li>
            <b>راجع</b> التغييرات في تبويب «النشر»، ثم اضغط «نشر التغييرات».
          </li>
          <li>
            <b>انتظر دقيقة أو دقيقتين</b> حتى يعيد GitHub بناء الموقع؛ اللوحة تخبرك حين يصبح التعديل ظاهرًا على
            الرابط المباشر.
          </li>
        </ol>
        <div className="adm-grid-3" style={{ marginTop: 16 }}>
          <button type="button" className="adm-btn" onClick={() => onTab("text")}>
            تعديل النصوص
          </button>
          <button type="button" className="adm-btn" onClick={() => onTab("projects")}>
            إدارة المشاريع
          </button>
          <button type="button" className="adm-btn" onClick={() => onTab("identity")}>
            الصورة والبيانات
          </button>
        </div>
      </div>

      <div className="adm-card">
        <header>
          <h2>الحساب والنشر</h2>
          <small>المستودع الذي يُنشر منه الموقع</small>
        </header>
        <div className="adm-kv">
          <div>
            <span>الحساب</span>
            <b dir="ltr">{account?.login || "—"}</b>
          </div>
          <div>
            <span>المستودع</span>
            <b dir="ltr">{repo.owner}/{repo.name}</b>
          </div>
          <div>
            <span>تغييرات غير منشورة</span>
            <b>{changed.length + uploads.length}</b>
          </div>
          <div>
            <span>آخر عملية نشر</span>
            <b>{phase.result ? phase.result.sha.slice(0, 7) : "—"}</b>
          </div>
        </div>
      </div>
    </>
  );
}

const arKeys = (item) =>
  item.category === "Real Estate"
    ? { title: "posterTitleAr", subtitle: "posterSubtitleAr", overview: "posterOverviewAr", deliverables: "posterDeliverablesAr" }
    : { title: "titleAr", subtitle: "subtitleAr", overview: "overviewAr", deliverables: "deliverablesAr" };

function ImageField({ label, value, preview, uploadImage, onDone, hint }) {
  const inputRef = useRef(null);
  const [busy, setBusy] = useState(false);
  const choose = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      const result = await uploadImage(file, {});
      onDone(result);
    } finally {
      setBusy(false);
    }
  };
  return (
    <div className="adm-image-field">
      <div className="adm-field-label">
        <span>{label}</span>
        {hint ? <code>{hint}</code> : null}
      </div>
      <div className="adm-image-row">
        <div className="adm-image-preview">{value ? <img src={preview(value)} alt="" /> : <span>لا صورة</span>}</div>
        <div className="adm-image-actions">
          <button type="button" className="adm-btn is-small" onClick={() => inputRef.current?.click()} disabled={busy}>
            {busy ? "جارٍ التجهيز…" : "رفع صورة"}
          </button>
          <input ref={inputRef} type="file" accept="image/*" hidden onChange={choose} />
          <input
            className="adm-input"
            dir="ltr"
            value={value || ""}
            onChange={(event) => onDone({ path: event.target.value })}
            placeholder="/img/..."
          />
        </div>
      </div>
    </div>
  );
}

function ProjectsEditor({ doc, update, preview, uploadImage, uploadVideo, notify }) {
  const [listKey, setListKey] = useState("projects");
  const [editing, setEditing] = useState(null);
  const list = doc[listKey] || [];
  const isReel = listKey === "reels";

  const blank = () => ({
    slug: `${listKey === "reels" ? "reel" : "project"}-${Date.now().toString(36).slice(-5)}`,
    title: "",
    category:
      listKey === "posters" ? "Social Media Posters" : listKey === "realEstate" ? "Real Estate" : "Branding",
    year: String(new Date().getFullYear()),
    client: "",
    role: listKey === "realEstate" ? "Social media campaign" : "Brand Identity",
    roleAr: "",
    subtitle: "",
    subtitleAr: "",
    overview: [""],
    overviewAr: [],
    deliverables: [],
    deliverablesAr: [],
    image: "",
    cardImage: "",
    views: "",
    likes: "",
    real: true,
    gallery: [],
  });

  const blankReel = () => ({
    slug: `reel-${Date.now().toString(36).slice(-5)}`,
    title: "",
    titleAr: "",
    subtitle: "",
    subtitleAr: "",
    duration: "0:30",
    src: "",
    poster: "",
    width: 720,
    height: 1280,
    client: "",
    year: String(new Date().getFullYear()),
  });

  const move = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= list.length) return;
    const next = list.slice();
    [next[index], next[target]] = [next[target], next[index]];
    update([listKey], next);
  };

  const remove = (index) => {
    if (!window.confirm("حذف هذا العنصر من الموقع؟")) return;
    update([listKey], list.filter((_, i) => i !== index));
    notify("تم الحذف. اضغط نشر لتطبيقه على الموقع.");
  };

  const create = () => {
    const item = isReel ? blankReel() : blank();
    update([listKey], [item, ...list]);
    setEditing(0);
  };

  return (
    <>
      <div className="adm-tabs">
        {Object.keys(LIST_LABELS).map((key) => (
          <button
            key={key}
            type="button"
            className={listKey === key ? "is-on" : ""}
            onClick={() => {
              setListKey(key);
              setEditing(null);
            }}
          >
            {LIST_LABELS[key]} ({(doc[key] || []).length})
          </button>
        ))}
      </div>

      <div className="adm-card">
        <header>
          <h2>{LIST_LABELS[listKey]}</h2>
          <button type="button" className="adm-btn is-primary is-small" onClick={create}>
            + إضافة {isReel ? "ريل" : "مشروع"}
          </button>
        </header>
        <div className="adm-rows">
          {list.map((item, index) => {
            const cover = isReel ? item.poster : item.cardImage || item.image || item.gallery?.[0]?.src;
            const title = item.title || "(بدون اسم)";
            return (
              <div className="adm-row" key={`${item.slug}-${index}`}>
                <div className="adm-row-thumb">{cover ? <img src={preview(cover)} alt="" /> : null}</div>
                <div className="adm-row-copy">
                  <strong>{title}</strong>
                  <small>
                    {item.slug}
                    {isReel ? ` · ${item.duration || ""}` : ` · ${item.gallery?.length || 0} صورة`}
                  </small>
                </div>
                <div className="adm-row-actions">
                  <button type="button" className="adm-btn is-small" onClick={() => setEditing(index)}>
                    تعديل
                  </button>
                  <button type="button" className="adm-btn is-small" onClick={() => move(index, -1)} title="أعلى">
                    ↑
                  </button>
                  <button type="button" className="adm-btn is-small" onClick={() => move(index, 1)} title="أسفل">
                    ↓
                  </button>
                  <button type="button" className="adm-btn is-small is-danger" onClick={() => remove(index)}>
                    حذف
                  </button>
                </div>
              </div>
            );
          })}
          {!list.length ? <p className="adm-note">لا يوجد عناصر بعد. أضف أول عنصر.</p> : null}
        </div>
      </div>

      {editing !== null && list[editing] ? (
        isReel ? (
          <ReelForm
            item={list[editing]}
            set={(key, value) => update([listKey, editing, key], value)}
            onClose={() => setEditing(null)}
            preview={preview}
            uploadImage={uploadImage}
            uploadVideo={uploadVideo}
          />
        ) : (
          <ProjectForm
            item={list[editing]}
            listKey={listKey}
            set={(key, value) => update([listKey, editing, key], value)}
            onClose={() => setEditing(null)}
            preview={preview}
            uploadImage={uploadImage}
            notify={notify}
          />
        )
      ) : null}
    </>
  );
}

function ProjectForm({ item, listKey, set, onClose, preview, uploadImage, notify }) {
  const keys = arKeys(item);
  const galleryRef = useRef(null);
  const [busy, setBusy] = useState(false);

  const addImages = async (event) => {
    const files = Array.from(event.target.files || []);
    event.target.value = "";
    if (!files.length) return;
    setBusy(true);
    try {
      const additions = [];
      for (const file of files) {
        const result = await uploadImage(file, {});
        additions.push({ src: result.path, width: result.width, height: result.height, caption: "" });
      }
      set("gallery", [...(item.gallery || []), ...additions]);
      if (!item.cardImage && additions[0]) set("cardImage", additions[0].src);
      if (!item.image && additions[0]) set("image", additions[0].src);
    } finally {
      setBusy(false);
    }
  };

  const gallery = item.gallery || [];
  const setShot = (index, patch) => set("gallery", gallery.map((shot, i) => (i === index ? { ...shot, ...patch } : shot)));
  const moveShot = (index, direction) => {
    const target = index + direction;
    if (target < 0 || target >= gallery.length) return;
    const next = gallery.slice();
    [next[index], next[target]] = [next[target], next[index]];
    set("gallery", next);
  };

  return (
    <div className="adm-editor" role="dialog" aria-modal="true">
      <div className="adm-editor-inner">
        <div className="adm-editor-head">
          <h2>{item.title || "مشروع جديد"}</h2>
          <div className="adm-editor-actions">
            <button type="button" className="adm-btn is-primary is-small" onClick={onClose}>
              تم
            </button>
          </div>
        </div>

        <div className="adm-pair">
          <div className="adm-lang">
            <span>الاسم (إنجليزي)</span>
            <input className="adm-input" dir="ltr" value={item.title || ""} onChange={(event) => set("title", event.target.value)} />
          </div>
          <div className="adm-lang">
            <span>الاسم (عربي)</span>
            <input className="adm-input" value={item[keys.title] || ""} onChange={(event) => set(keys.title, event.target.value)} />
          </div>
        </div>

        <div className="adm-grid-3" style={{ marginTop: 14 }}>
          <label className="adm-lang">
            <span>الفئة</span>
            <select className="adm-select" value={item.category || ""} onChange={(event) => set("category", event.target.value)}>
              {["Branding", "Company Profiles", "Social Media Posters", "Real Estate"].map((category) => (
                <option key={category} value={category}>
                  {CATEGORY_LABELS[category] || category}
                </option>
              ))}
            </select>
          </label>
          <label className="adm-lang">
            <span>السنة</span>
            <input className="adm-input" dir="ltr" value={item.year || ""} onChange={(event) => set("year", event.target.value)} />
          </label>
          <label className="adm-lang">
            <span>العميل</span>
            <input className="adm-input" value={item.client || ""} onChange={(event) => set("client", event.target.value)} />
          </label>
        </div>

        <div className="adm-pair" style={{ marginTop: 14 }}>
          <div className="adm-lang">
            <span>الدور (إنجليزي)</span>
            <input className="adm-input" dir="ltr" value={item.role || ""} onChange={(event) => set("role", event.target.value)} />
          </div>
          <div className="adm-lang">
            <span>الدور (عربي)</span>
            <input className="adm-input" value={item.roleAr || ""} onChange={(event) => set("roleAr", event.target.value)} />
          </div>
        </div>

        <div className="adm-pair" style={{ marginTop: 14 }}>
          <div className="adm-lang">
            <span>السطر التعريفي (إنجليزي)</span>
            <textarea className="adm-area" dir="ltr" rows={2} value={item.subtitle || ""} onChange={(event) => set("subtitle", event.target.value)} />
          </div>
          <div className="adm-lang">
            <span>السطر التعريفي (عربي)</span>
            <textarea className="adm-area" rows={2} value={item[keys.subtitle] || ""} onChange={(event) => set(keys.subtitle, event.target.value)} />
          </div>
        </div>

        <div className="adm-pair" style={{ marginTop: 14 }}>
          <div className="adm-lang">
            <span>نبذة المشروع (إنجليزي)</span>
            <ListInput value={item.overview || []} onChange={(next) => set("overview", next)} />
          </div>
          <div className="adm-lang">
            <span>نبذة المشروع (عربي)</span>
            <ListInput value={item[keys.overview] || []} onChange={(next) => set(keys.overview, next)} />
          </div>
        </div>

        <div className="adm-pair" style={{ marginTop: 14 }}>
          <div className="adm-lang">
            <span>المخرجات (إنجليزي)</span>
            <ListInput value={item.deliverables || []} onChange={(next) => set("deliverables", next)} />
          </div>
          <div className="adm-lang">
            <span>المخرجات (عربي)</span>
            <ListInput value={item[keys.deliverables] || []} onChange={(next) => set(keys.deliverables, next)} />
          </div>
        </div>

        <div className="adm-pair" style={{ marginTop: 18 }}>
          <ImageField
            label="صورة كارت المشروع"
            hint={item.cardImage || "cardImage"}
            value={item.cardImage}
            preview={preview}
            uploadImage={uploadImage}
            onDone={(result) => set("cardImage", result.path)}
          />
          <ImageField
            label="صورة صفحة المشروع"
            hint={item.image || "image"}
            value={item.image}
            preview={preview}
            uploadImage={uploadImage}
            onDone={(result) => set("image", result.path)}
          />
        </div>

        <div className="adm-field" style={{ marginTop: 10 }}>
          <div className="adm-field-label">
            <span>صور المشروع ({gallery.length})</span>
            <code>gallery</code>
          </div>
          <div className="adm-gallery">
            {gallery.map((shot, index) => (
              <div className="adm-shot" key={`${shot.src}-${index}`}>
                <img src={preview(shot.src)} alt="" />
                <div className="adm-shot-body">
                  <input
                    className="adm-input"
                    placeholder="وصف الصورة (إنجليزي)"
                    value={shot.caption || ""}
                    onChange={(event) => setShot(index, { caption: event.target.value })}
                  />
                  <input
                    className="adm-input"
                    placeholder="وصف الصورة (عربي)"
                    value={shot.captionAr || ""}
                    onChange={(event) => setShot(index, { captionAr: event.target.value })}
                  />
                  <div className="adm-shot-actions">
                    <button type="button" onClick={() => moveShot(index, -1)}>
                      ↑
                    </button>
                    <button type="button" onClick={() => moveShot(index, 1)}>
                      ↓
                    </button>
                    <button type="button" onClick={() => set("cardImage", shot.src)}>
                      كارت
                    </button>
                    <button type="button" onClick={() => set("gallery", gallery.filter((_, i) => i !== index))}>
                      ×
                    </button>
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="adm-drop" onClick={() => galleryRef.current?.click()} disabled={busy}>
              {busy ? "جارٍ تجهيز الصور…" : "+ إضافة صور"}
            </button>
            <input ref={galleryRef} type="file" accept="image/*" multiple hidden onChange={addImages} />
          </div>
          <p className="adm-note" style={{ marginTop: 10 }}>
            الصور تُصغَّر تلقائيًا قبل الرفع. ترتيبها هنا هو ترتيب ظهورها في صفحة المشروع.
          </p>
        </div>

        <div className="adm-pair" style={{ marginTop: 14 }}>
          <label className="adm-lang">
            <span>المسار (slug)</span>
            <input className="adm-input" dir="ltr" value={item.slug || ""} onChange={(event) => set("slug", slugify(event.target.value))} />
          </label>
          <label className="adm-lang">
            <span>ملاحظة</span>
            <p className="adm-note" style={{ margin: 0 }}>
              تغيير المسار يغيّر رابط صفحة المشروع؛ الأفضل تركه كما هو.
            </p>
          </label>
        </div>

        <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 20 }}>
          <button type="button" className="adm-btn is-primary" onClick={onClose}>
            حفظ وإغلاق
          </button>
        </div>
      </div>
    </div>
  );
}

function ReelForm({ item, set, onClose, preview, uploadImage, uploadVideo }) {
  const posterRef = useRef(null);
  const videoRef = useRef(null);
  const [busy, setBusy] = useState("");

  const pickPoster = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy("poster");
    try {
      const result = await uploadImage(file, { maxWidth: 1080, maxHeight: 1920 });
      set("poster", result.path);
    } finally {
      setBusy("");
    }
  };

  const pickVideo = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy("video");
    try {
      const result = await uploadVideo(file, {});
      set("src", result.path);
    } catch (error) {
      window.alert(error.message);
    } finally {
      setBusy("");
    }
  };

  return (
    <div className="adm-editor" role="dialog" aria-modal="true">
      <div className="adm-editor-inner">
        <div className="adm-editor-head">
          <h2>{item.title || "ريل جديد"}</h2>
          <button type="button" className="adm-btn is-primary is-small" onClick={onClose}>
            تم
          </button>
        </div>

        <div className="adm-pair">
          <label className="adm-lang">
            <span>الاسم (إنجليزي)</span>
            <input className="adm-input" dir="ltr" value={item.title || ""} onChange={(event) => set("title", event.target.value)} />
          </label>
          <label className="adm-lang">
            <span>الاسم (عربي)</span>
            <input className="adm-input" value={item.titleAr || ""} onChange={(event) => set("titleAr", event.target.value)} />
          </label>
        </div>
        <div className="adm-pair" style={{ marginTop: 14 }}>
          <label className="adm-lang">
            <span>الوصف (إنجليزي)</span>
            <textarea className="adm-area" dir="ltr" rows={2} value={item.subtitle || ""} onChange={(event) => set("subtitle", event.target.value)} />
          </label>
          <label className="adm-lang">
            <span>الوصف (عربي)</span>
            <textarea className="adm-area" rows={2} value={item.subtitleAr || ""} onChange={(event) => set("subtitleAr", event.target.value)} />
          </label>
        </div>
        <div className="adm-grid-3" style={{ marginTop: 14 }}>
          <label className="adm-lang">
            <span>المدة</span>
            <input className="adm-input" dir="ltr" value={item.duration || ""} onChange={(event) => set("duration", event.target.value)} />
          </label>
          <label className="adm-lang">
            <span>العميل</span>
            <input className="adm-input" value={item.client || ""} onChange={(event) => set("client", event.target.value)} />
          </label>
          <label className="adm-lang">
            <span>السنة</span>
            <input className="adm-input" dir="ltr" value={item.year || ""} onChange={(event) => set("year", event.target.value)} />
          </label>
        </div>

        <div className="adm-pair" style={{ marginTop: 18 }}>
          <ImageField
            label="صورة الريل"
            hint={item.poster || "poster"}
            value={item.poster}
            preview={preview}
            uploadImage={uploadImage}
            onDone={(result) => set("poster", result.path)}
          />
          <div className="adm-image-field">
            <div className="adm-field-label">
              <span>ملف الفيديو</span>
              <code>{item.src || "src"}</code>
            </div>
            <div className="adm-image-actions">
              <button type="button" className="adm-btn is-small" onClick={() => videoRef.current?.click()} disabled={busy === "video"}>
                {busy === "video" ? "جارٍ الرفع…" : "رفع فيديو MP4"}
              </button>
              <input ref={videoRef} type="file" accept="video/mp4" hidden onChange={pickVideo} />
              <input className="adm-input" dir="ltr" value={item.src || ""} onChange={(event) => set("src", event.target.value)} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SectionsEditor({ doc, update, preview, uploadImage }) {
  const disciplines = doc.sections.disciplines || [];
  const boards = doc.sections.logoBoards || [];
  const boardInput = useRef(null);
  const [boardIndex, setBoardIndex] = useState(null);

  const pickBoardImage = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file || boardIndex === null) return;
    const board = boards[boardIndex];
    await uploadImage(file, { fixedPath: `/client-logos/boards/${board.id}.webp`, type: "image/webp" });
    setBoardIndex(null);
  };

  return (
    <>
      <section className="adm-card">
        <header>
          <h2>أقسام الأعمال</h2>
          <small>الأسماء والوسوم التي تظهر في قسم الأعمال وصفحات الأقسام</small>
        </header>
        {disciplines.map((discipline, index) => (
          <div className="adm-group" key={discipline.category} style={{ marginBottom: 12 }}>
            <div className="adm-group-head">
              <span>
                {String(index + 1).padStart(2, "0")} · {discipline.category}
              </span>
            </div>
            <div className="adm-pair">
              <label className="adm-lang">
                <span>الاسم (إنجليزي)</span>
                <input
                  className="adm-input"
                  dir="ltr"
                  value={discipline.title}
                  onChange={(event) => update(["sections", "disciplines", index, "title"], event.target.value)}
                />
              </label>
              <label className="adm-lang">
                <span>الاسم (عربي)</span>
                <input
                  className="adm-input"
                  value={discipline.arabic}
                  onChange={(event) => update(["sections", "disciplines", index, "arabic"], event.target.value)}
                />
              </label>
            </div>
            <div className="adm-pair">
              <div className="adm-lang">
                <span>الوسوم (إنجليزي)</span>
                <ListInput
                  value={discipline.tags}
                  onChange={(next) => update(["sections", "disciplines", index, "tags"], next)}
                />
              </div>
              <div className="adm-lang">
                <span>الوسوم (عربي)</span>
                <ListInput
                  value={discipline.arabicTags}
                  onChange={(next) => update(["sections", "disciplines", index, "arabicTags"], next)}
                />
              </div>
            </div>
          </div>
        ))}
      </section>

      <section className="adm-card">
        <header>
          <h2>لوحات الشعارات ({boards.length})</h2>
          <small>الاسم الظاهر تحت كل لوحة في قسم الشعارات</small>
        </header>
        <div className="adm-rows">
          {boards.map((board, index) => (
            <div className="adm-row" key={board.id}>
              <div className="adm-row-thumb">
                <img src={preview(`/client-logos/boards/${board.id}.webp`)} alt="" />
              </div>
              <div className="adm-row-copy">
                <input
                  className="adm-input"
                  value={board.name}
                  onChange={(event) => update(["sections", "logoBoards", index, "name"], event.target.value)}
                />
                <small>{board.id}</small>
              </div>
              <div className="adm-row-actions">
                <button
                  type="button"
                  className="adm-btn is-small"
                  onClick={() => {
                    setBoardIndex(index);
                    boardInput.current?.click();
                  }}
                >
                  تغيير الصورة
                </button>
                <button
                  type="button"
                  className="adm-btn is-small"
                  onClick={() => update(["sections", "logoBoards"], boards.filter((_, i) => i !== index))}
                >
                  حذف
                </button>
              </div>
            </div>
          ))}
        </div>
        <input ref={boardInput} type="file" accept="image/*" hidden onChange={pickBoardImage} />
        <button
          type="button"
          className="adm-add"
          style={{ marginTop: 12 }}
          onClick={() => {
            const id = window.prompt("رقم اللوحة كما في اسم الملف (مثال 41):");
            if (!id) return;
            const name = window.prompt("اسم العلامة:") || "";
            update(["sections", "logoBoards"], [...boards, { id: id.trim(), name }]);
          }}
        >
          + إضافة لوحة
        </button>
      </section>
    </>
  );
}

function SocialEditor({ doc, update }) {
  const links = doc.site.connect || [];
  return (
    <section className="adm-card">
      <header>
        <h2>روابط السوشيال ميديا</h2>
        <small>تظهر في الهيرو والفوتر وصفحة التواصل</small>
      </header>
      <div className="adm-list">
        {links.map((link, index) => (
          <div className="adm-group" key={index}>
            <div className="adm-group-head">
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div style={{ display: "flex", gap: 5 }}>
                <button
                  type="button"
                  className="adm-icon"
                  onClick={() => {
                    if (index === 0) return;
                    const next = links.slice();
                    [next[index - 1], next[index]] = [next[index], next[index - 1]];
                    update(["site", "connect"], next);
                  }}
                >
                  ↑
                </button>
                <button
                  type="button"
                  className="adm-icon"
                  onClick={() => {
                    if (index === links.length - 1) return;
                    const next = links.slice();
                    [next[index + 1], next[index]] = [next[index], next[index + 1]];
                    update(["site", "connect"], next);
                  }}
                >
                  ↓
                </button>
                <button
                  type="button"
                  className="adm-icon"
                  onClick={() => update(["site", "connect"], links.filter((_, i) => i !== index))}
                >
                  ×
                </button>
              </div>
            </div>
            <div className="adm-pair">
              <label className="adm-lang">
                <span>الاسم</span>
                <input
                  className="adm-input"
                  value={link.label}
                  onChange={(event) => update(["site", "connect", index, "label"], event.target.value)}
                />
              </label>
              <label className="adm-lang">
                <span>الرابط</span>
                <input
                  className="adm-input"
                  dir="ltr"
                  value={link.href}
                  onChange={(event) => update(["site", "connect", index, "href"], event.target.value)}
                />
              </label>
            </div>
          </div>
        ))}
        <button
          type="button"
          className="adm-add"
          onClick={() => update(["site", "connect"], [...links, { label: "Instagram", href: "https://" }])}
        >
          + إضافة رابط
        </button>
      </div>
      <p className="adm-note" style={{ marginTop: 12 }}>
        اسم الرابط يستخدمه الموقع لاختيار الأيقونة: Behance، Instagram، LinkedIn، Facebook، Pinterest، Mostaql، WhatsApp.
      </p>
    </section>
  );
}

function IdentityEditor({ doc, update, preview, uploadImage, uploadFile }) {
  const site = doc.site;
  const portraitInput = useRef(null);
  const [busy, setBusy] = useState(false);

  const pickPortrait = async (event) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) return;
    setBusy(true);
    try {
      await uploadImage(file, { fixedPath: "/portrait.jpg", type: "image/jpeg", maxWidth: 1600, maxHeight: 2000 });
    } finally {
      setBusy(false);
    }
  };

  const rows = [
    ["name", "الاسم الظاهر", "Karim Ezz"],
    ["wordmark", "الكلمة المميزة", "KARIM EZZ"],
    ["tagline", "سطر الهوية تحت الشعار", "Branding Design & Art Director"],
    ["role", "المسمى الوظيفي", "Art Director & Brand Identity Specialist"],
    ["city", "المدينة", "Mansoura, Egypt"],
    ["email", "البريد الإلكتروني", "name@example.com"],
    ["phone", "رقم الهاتف كما يظهر", "+20 100 000 0000"],
    ["phoneHref", "رقم الهاتف للاتصال", "+201000000000"],
    ["availability", "حالة التوفر", "Available for new projects"],
  ];

  return (
    <>
      <section className="adm-card">
        <header>
          <h2>الصورة الشخصية</h2>
          <small>تظهر في الهيرو بحجم كبير — الأفضل صورة رأسية واضحة</small>
        </header>
        <div className="adm-image-row">
          <div className="adm-image-preview is-portrait">
            <img src={preview(site.portrait || "/portrait.jpg")} alt="" />
          </div>
          <div className="adm-image-actions">
            <button type="button" className="adm-btn is-primary" onClick={() => portraitInput.current?.click()} disabled={busy}>
              {busy ? "جارٍ التجهيز…" : "تغيير الصورة"}
            </button>
            <input ref={portraitInput} type="file" accept="image/*" hidden onChange={pickPortrait} />
            <p className="adm-note" style={{ margin: 0 }}>
              تُقصّ الصورة وتُصغَّر تلقائيًا وتُرفع باسم <code dir="ltr">portrait.jpg</code>.
            </p>
          </div>
        </div>
      </section>

      <section className="adm-card">
        <header>
          <h2>بيانات الموقع</h2>
          <small>الاسم والتواصل والروابط الأساسية</small>
        </header>
        {rows.map(([key, label, placeholder]) => (
          <div className="adm-field" key={key}>
            <div className="adm-field-label">
              <span>{label}</span>
              <code>{key}</code>
            </div>
            <input
              className="adm-input"
              dir={key === "phoneHref" || key === "email" ? "ltr" : undefined}
              placeholder={placeholder}
              value={site[key] || ""}
              onChange={(event) => update(["site", key], event.target.value)}
            />
          </div>
        ))}
      </section>

      <section className="adm-card">
        <header>
          <h2>الأرقام في الهيرو</h2>
          <small>القيم الرقمية فقط؛ العناوين تُعدَّل من تبويب النصوص</small>
        </header>
        {(site.stats || []).map((stat, index) => (
          <div className="adm-pair" key={index} style={{ marginBottom: 10 }}>
            <label className="adm-lang">
              <span>الرقم {index + 1}</span>
              <input
                className="adm-input"
                dir="ltr"
                value={stat.value || ""}
                onChange={(event) => update(["site", "stats", index, "value"], event.target.value)}
              />
            </label>
            <label className="adm-lang">
              <span>اللاحقة (مثل +)</span>
              <input
                className="adm-input"
                dir="ltr"
                value={stat.suffix || ""}
                onChange={(event) => update(["site", "stats", index, "suffix"], event.target.value)}
              />
            </label>
          </div>
        ))}
      </section>

      <section className="adm-card">
        <header>
          <h2>الشعارات</h2>
          <small>شعار القائمة والفوتر</small>
        </header>
        <div className="adm-pair">
          <ImageField
            label="شعار القائمة"
            hint={site.logos?.mark || "/logo-mark.png"}
            value={site.logos?.mark}
            preview={preview}
            uploadImage={(file, options) => uploadImage(file, { ...options, fixedPath: "/logo-mark.png", type: "image/png" })}
            onDone={(result) => update(["site", "logos", "mark"], result.path)}
          />
          <ImageField
            label="شعار الفوتر"
            hint={site.logos?.lockup || "/logo-lockup.png"}
            value={site.logos?.lockup}
            preview={preview}
            uploadImage={(file, options) => uploadImage(file, { ...options, fixedPath: "/logo-lockup.png", type: "image/png" })}
            onDone={(result) => update(["site", "logos", "lockup"], result.path)}
          />
        </div>
      </section>
    </>
  );
}

function PublishPanel({ changed, uploads, phase, onPublish, nextFiles }) {
  const ready = changed.length + uploads.length > 0;
  return (
    <>
      <section className="adm-card">
        <header>
          <h2>التغييرات غير المنشورة</h2>
          <small>{ready ? "جاهزة للنشر" : "لا يوجد شيء جديد"}</small>
        </header>
        {ready ? (
          <div className="adm-rows">
            {changed.map((path) => (
              <div className="adm-row" key={path} style={{ gridTemplateColumns: "1fr" }}>
                <div className="adm-row-copy">
                  <strong dir="ltr">{path}</strong>
                  <small>{nextFiles[path].length.toLocaleString("en")} حرف</small>
                </div>
              </div>
            ))}
            {uploads.map((upload) => (
              <div className="adm-row" key={upload.path} style={{ gridTemplateColumns: "1fr" }}>
                <div className="adm-row-copy">
                  <strong dir="ltr">{`public${upload.path}`}</strong>
                  <small>{kb(upload.bytes)}</small>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <p className="adm-note">عدّل شيئًا من التبويبات، وسيظهر هنا ما سينشر.</p>
        )}
        <div style={{ display: "flex", gap: 10, marginTop: 18, flexWrap: "wrap" }}>
          <button className="adm-btn is-primary" onClick={onPublish} disabled={!ready || phase.status === "running"}>
            {phase.status === "running" ? "جارٍ النشر…" : "نشر التغييرات"}
          </button>
          {phase.result ? (
            <a className="adm-btn" href={phase.result.commitUrl} target="_blank" rel="noreferrer">
              الكوميت على GitHub ↗
            </a>
          ) : null}
          {phase.result ? (
            <a className="adm-btn" href={repo.live} target="_blank" rel="noreferrer">
              فتح الموقع ↗
            </a>
          ) : null}
        </div>
        {phase.log.length ? (
          <div className="adm-log">
            {phase.log.map((line, index) => (
              <div key={index}>
                <i>›</i>
                <span>{line}</span>
              </div>
            ))}
          </div>
        ) : null}
        <p className="adm-note" style={{ marginTop: 14 }}>
          النشر يرسل التغييرات إلى GitHub، ثم يبني الموقع من جديد خلال دقيقة إلى ثلاث. الرابط المباشر يتحدث تلقائيًا،
          واللوحة تنتظر حتى تتأكد أن النسخة الجديدة ظهرت.
        </p>
      </section>
    </>
  );
}

export default function AdminPage() {
  const [ready, setReady] = useState(false);
  const [token, setToken] = useState("");
  const [account, setAccount] = useState(null);
  const [doc, setDoc] = useState(seedDoc);
  const [baseline, setBaseline] = useState(() => serialize(seedDoc()));
  const [tab, setTab] = useState("overview");
  const [uploads, setUploads] = useState([]);
  const [toast, setToast] = useState("");
  const [draft, setDraft] = useState(null);
  const [phase, setPhase] = useState({ status: "idle", log: [], result: null });

  useEffect(() => {
    document.body.classList.add("adm-body");
    return () => document.body.classList.remove("adm-body");
  }, []);

  useEffect(() => {
    let cancelled = false;
    const stored = window.localStorage.getItem(TOKEN_KEY);
    if (stored) {
      verifyToken(stored)
        .then((info) => {
          if (cancelled) return;
          if (!info.canPush) throw new Error("no push");
          setToken(stored);
          setAccount(info);
        })
        .catch(() => {
          if (cancelled) return;
          window.localStorage.removeItem(TOKEN_KEY);
        });
    }
    try {
      const raw = window.localStorage.getItem(DRAFT_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed?.doc && serialize(parsed.doc) !== serialize(seedDoc())) setDraft(parsed);
      }
    } catch (error) {
      /* ignore a broken draft */
    }
    setReady(true);
    return () => {
      cancelled = true;
    };
  }, []);

  const hasChanges = useMemo(() => {
    const files = serialize(doc);
    return Object.keys(files).some((path) => files[path] !== baseline[path]);
  }, [doc, baseline]);

  useEffect(() => {
    if (!token) return undefined;
    if (!hasChanges) {
      window.localStorage.removeItem(DRAFT_KEY);
      return undefined;
    }
    const timer = setTimeout(() => {
      try {
        window.localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: Date.now(), doc }));
      } catch (error) {
        /* storage may be full; the publish flow does not depend on it */
      }
    }, 700);
    return () => clearTimeout(timer);
  }, [doc, token, hasChanges]);

  const notify = useCallback((message) => {
    setToast(message);
    window.setTimeout(() => setToast(""), 3200);
  }, []);

  const update = useCallback((path, value) => {
    setDoc((current) => setPath(current, path, value));
  }, []);

  const nextFiles = useMemo(() => serialize(doc), [doc]);
  const changed = useMemo(() => Object.keys(nextFiles).filter((path) => nextFiles[path] !== baseline[path]), [nextFiles, baseline]);
  const dirty = changed.length + uploads.length > 0;

  const preview = useCallback(
    (path) => {
      if (!path) return "";
      const upload = uploads.find((item) => item.path === path);
      return upload ? upload.url : asset(path);
    },
    [uploads]
  );

  const uploadImage = useCallback(async (file, options = {}) => {
    const { fixedPath, type = "image/webp", maxWidth = 2200, maxHeight = 2200 } = options;
    const prepared = await prepareImage(file, { type, maxWidth, maxHeight });
    const extension = prepared.mime === "image/png" ? "png" : prepared.mime === "image/jpeg" ? "jpg" : "webp";
    const path = fixedPath || `/img/uploads/${slugify(file.name.replace(/\.[^.]+$/, ""))}-${stamp()}.${extension}`;
    const url = `data:${prepared.mime};base64,${prepared.base64}`;
    setUploads((current) => [
      ...current.filter((item) => item.path !== path),
      { path, base64: prepared.base64, url, bytes: prepared.bytes },
    ]);
    return { path, width: prepared.width, height: prepared.height, url, bytes: prepared.bytes };
  }, []);

  const uploadVideo = useCallback(async (file, options = {}) => {
    if (file.size > 45 * 1024 * 1024) throw new Error("حجم الفيديو أكبر من ٤٥ ميجا. اضغطه ثم أعد المحاولة.");
    const buffer = new Uint8Array(await file.arrayBuffer());
    const base64 = toBase64(buffer);
    const extension = (file.name.split(".").pop() || "mp4").toLowerCase();
    const path = options.fixedPath || `/media/uploads/${slugify(file.name.replace(/\.[^.]+$/, ""))}-${stamp()}.${extension}`;
    setUploads((current) => [...current.filter((item) => item.path !== path), { path, base64, url: "", bytes: file.size }]);
    return { path, bytes: file.size };
  }, []);

  const signIn = (value, info) => {
    window.localStorage.setItem(TOKEN_KEY, value);
    setToken(value);
    setAccount(info);
    setPhase({ status: "idle", log: [], result: null });
  };

  const signOut = () => {
    window.localStorage.removeItem(TOKEN_KEY);
    setToken("");
    setAccount(null);
  };

  const publish = useCallback(async () => {
    if (!token || !dirty || phase.status === "running") return;
    const files = changed.map((path) => ({ path, content: nextFiles[path] }));
    const images = uploads.map((upload) => ({ path: `public${upload.path}`, base64: upload.base64 }));
    const payload = [...files, ...images];
    setPhase({ status: "running", log: [`إرسال ${payload.length} ملف إلى GitHub…`], result: null });
    const log = (line) => setPhase((current) => ({ ...current, log: [...current.log, line] }));
    try {
      const result = await publishFiles(token, payload, commitMessage(changed, uploads));
      setPhase((current) => ({ ...current, result }));
      log(`تم إنشاء الكوميت ${result.sha.slice(0, 7)}.`);
      setBaseline(nextFiles);
      setUploads([]);
      window.localStorage.removeItem(DRAFT_KEY);
      setDraft(null);
      let announced = false;
      for (let attempt = 0; attempt < 40; attempt += 1) {
        await sleep(8000);
        if (!announced) {
          log("GitHub يبني الموقع الآن…");
          announced = true;
        }
        const run = await runForCommit(token, result.sha);
        if (run && run.status === "completed" && run.conclusion && run.conclusion !== "success") {
          setPhase((current) => ({ ...current, status: "error" }));
          log(`توقف البناء: ${run.conclusion}. افتح صفحة التشغيل للمزيد.`);
          return;
        }
        const live = await liveBuildSha();
        if (live && live === result.sha) {
          setPhase((current) => ({ ...current, status: "done" }));
          log("ظهر التعديل على الموقع المباشر.");
          notify("تم النشر وظهر التعديل على الموقع.");
          return;
        }
        if (attempt % 3 === 2) log(`ما زال البناء جاريًا… (${Math.max(1, Math.round(((attempt + 1) * 8) / 60))} دقيقة)`);
      }
      setPhase((current) => ({ ...current, status: "done" }));
      log("تم النشر. البناء قد يتأخر أكثر من المعتاد؛ افتح الموقع للتأكد بعد دقيقة.");
    } catch (error) {
      setPhase((current) => ({ ...current, status: "error" }));
      log(error.message || "فشل النشر.");
    }
  }, [token, dirty, phase.status, changed, nextFiles, uploads, notify]);

  const restoreDraft = () => {
    if (!draft?.doc) return;
    setDoc(draft.doc);
    setDraft(null);
    notify("تم استرجاع التعديلات المحفوظة على هذا الجهاز.");
  };

  const discardDraft = () => {
    window.localStorage.removeItem(DRAFT_KEY);
    setDraft(null);
  };

  if (!ready) return <div className="adm" />;

  if (!token) return <Login onSignedIn={signIn} />;

  const current = TABS.find((item) => item.key === tab);

  return (
    <div className="adm" dir="rtl">
      <aside className="adm-rail">
        <a className="adm-brand" href={repo.live} target="_blank" rel="noreferrer">
          <img src={asset("/logo-mark.png")} alt="" />
          <div>
            <strong>KARIM EZZ</strong>
            <span>لوحة التحكم</span>
          </div>
        </a>
        <nav className="adm-nav">
          {TABS.map((item) => (
            <button
              key={item.key}
              type="button"
              className={tab === item.key ? "is-on" : ""}
              onClick={() => setTab(item.key)}
            >
              <i>{item.num}</i>
              {item.label}
              {item.key === "publish" && dirty ? <b style={{ marginInlineStart: "auto", color: "var(--gold-light)" }}>•</b> : null}
            </button>
          ))}
        </nav>
        <div className="adm-rail-foot">
          <span dir="ltr">{account?.login}</span>
          <a href={repo.live} target="_blank" rel="noreferrer">
            فتح الموقع ↗
          </a>
          <button type="button" className="adm-btn is-small" onClick={signOut}>
            خروج
          </button>
        </div>
      </aside>

      <main className="adm-main">
        <header className="adm-top">
          <div>
            <h1>{current.label}</h1>
            <p>موقع كريم عز — تعديل المحتوى والنشر</p>
          </div>
          <div className="adm-top-actions">
            <span className="adm-chip">
              {dirty ? (
                <>
                  <b>{changed.length + uploads.length}</b> تغيير غير منشور
                </>
              ) : (
                "كل شيء منشور"
              )}
            </span>
            <button type="button" className="adm-btn is-primary" onClick={() => setTab("publish")} disabled={!dirty}>
              مراجعة ونشر
            </button>
          </div>
        </header>

        {draft ? (
          <div className="adm-banner">
            <span>يوجد تعديل غير منشور محفوظ على هذا الجهاز من {new Date(draft.savedAt).toLocaleString("ar-EG")}.</span>
            <span style={{ display: "flex", gap: 8 }}>
              <button type="button" className="adm-btn is-small is-primary" onClick={restoreDraft}>
                استرجاع
              </button>
              <button type="button" className="adm-btn is-small" onClick={discardDraft}>
                تجاهل
              </button>
            </span>
          </div>
        ) : null}

        {tab === "overview" ? (
          <Overview doc={doc} account={account} changed={changed} uploads={uploads} phase={phase} onTab={setTab} />
        ) : null}
        {tab === "text" ? <CopyEditor doc={doc} update={update} /> : null}
        {tab === "projects" ? (
          <ProjectsEditor
            doc={doc}
            update={update}
            preview={preview}
            uploadImage={uploadImage}
            uploadVideo={uploadVideo}
            notify={notify}
          />
        ) : null}
        {tab === "sections" ? <SectionsEditor doc={doc} update={update} preview={preview} uploadImage={uploadImage} /> : null}
        {tab === "social" ? <SocialEditor doc={doc} update={update} /> : null}
        {tab === "identity" ? (
          <IdentityEditor doc={doc} update={update} preview={preview} uploadImage={uploadImage} uploadFile={uploadVideo} />
        ) : null}
        {tab === "publish" ? (
          <PublishPanel changed={changed} uploads={uploads} phase={phase} onPublish={publish} nextFiles={nextFiles} />
        ) : null}
      </main>

      {toast ? <div className="adm-toast">{toast}</div> : null}
    </div>
  );
}
