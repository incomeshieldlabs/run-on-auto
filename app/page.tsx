import type { Metadata } from "next";
import { HomeCommandCenter } from "@/components/home/home-command-center";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Put Your Business on Autopilot",
  description:
    "RunOnAuto helps growing businesses eliminate repetitive work, respond to leads faster, connect their systems, and scale operations with enterprise-grade AI automation.",
  path: "/",
});

export default function HomePage() {
  return <HomeCommandCenter />;
}
