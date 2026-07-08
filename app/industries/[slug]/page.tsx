import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { IndustryTemplate } from "@/components/industry-template";
import { buildMetadata } from "@/lib/seo";
import { industryPages } from "@/lib/site-content";

export function generateStaticParams() {
  return industryPages.map((industry) => ({ slug: industry.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const industry = industryPages.find((item) => item.slug === slug);

  if (!industry) {
    return buildMetadata({
      title: "Industries",
      description: "Industry-specific AI automation and business systems pages.",
      path: "/industries",
    });
  }

  return buildMetadata({
    title: industry.title,
    description: industry.summary,
    path: `/industries/${industry.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const industry = industryPages.find((item) => item.slug === slug);

  if (!industry) {
    notFound();
  }

  return <IndustryTemplate industry={industry} />;
}
