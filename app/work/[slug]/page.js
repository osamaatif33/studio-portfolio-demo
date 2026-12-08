import CaseStudyContent from "@/components/CaseStudyContent";
import { getProject, projects } from "@/lib/projects";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const project = getProject(slug);
  return {
    title: project ? `${project.title} — Case study` : "Case study",
    description: project ? `${project.title} — project by Karim Ezz` : undefined,
    icons: { icon: "/studio-portfolio-demo/logo-mark.png" },
    robots: { index: false, follow: false },
  };
}

export default async function CaseStudy({ params }) {
  const { slug } = await params;
  return <CaseStudyContent slug={slug} />;
}
