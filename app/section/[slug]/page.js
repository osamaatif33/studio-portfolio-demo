import CategoryPage from "@/components/CategoryPage";
import PosterCategoryPage from "@/components/PosterCategoryPage";
import { categories } from "@/lib/projects";

export function generateStaticParams() { return categories.slice(1).map((category) => ({ slug: categorySlug(category) })); }
export function categorySlug(category) { return category.toLowerCase().replaceAll(" ", "-"); }
export default async function Section({ params }) { const { slug } = await params; if (slug === "social-media-posters") return <PosterCategoryPage />; return <CategoryPage slug={slug} />; }
