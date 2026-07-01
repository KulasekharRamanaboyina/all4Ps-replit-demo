import { projects } from "@/data/projects";
import { CaseStudyContent } from "./CaseStudyContent";

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  return <CaseStudyContent slug={slug} />;
}
