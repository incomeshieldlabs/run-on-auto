import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SolutionTemplate } from "@/components/solution-template";
import { buildMetadata } from "@/lib/seo";
import { solutionPages } from "@/lib/site-content";

export function generateStaticParams() {
  return solutionPages.map((solution) => ({ slug: solution.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const solution = solutionPages.find((item) => item.slug === slug);

  if (!solution) {
    return buildMetadata({
      title: "Solutions",
      description: "Consulting-led AI automation and business systems solutions.",
      path: "/solutions",
    });
  }

  return buildMetadata({
    title: solution.title,
    description: solution.summary,
    path: `/solutions/${solution.slug}`,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const solution = solutionPages.find((item) => item.slug === slug);

  if (!solution) {
    notFound();
  }

  return <SolutionTemplate solution={solution} />;
}
