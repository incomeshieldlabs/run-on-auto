import type { Metadata } from "next";

const siteName = "RunOnAuto";
const baseDescription =
  "Enterprise-grade AI automation and business systems for growing businesses.";
const metadataBase = new URL("https://runonauto.co");
const ogImage = "/assets/social/runonauto-og-image.png";

export function buildMetadata({
  title,
  description,
  path = "",
}: {
  title: string;
  description: string;
  path?: string;
}): Metadata {
  const absoluteTitle = `${title} | ${siteName}`;
  const canonical = `https://runonauto.co${path}`;

  return {
    title: absoluteTitle,
    description,
    metadataBase,
    alternates: {
      canonical,
    },
    icons: {
      icon: [
        { url: "/favicon.svg", type: "image/svg+xml" },
        { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
        { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      ],
      shortcut: "/favicon.svg",
      apple: [{ url: "/assets/icons/app-icon-180x180.png", sizes: "180x180", type: "image/png" }],
    },
    openGraph: {
      title: absoluteTitle,
      description,
      url: canonical,
      siteName,
      type: "website",
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: "RunOnAuto AI automation command center preview",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: absoluteTitle,
      description,
      images: [ogImage],
    },
    keywords: [
      "AI automation consulting",
      "business systems consultancy",
      "CRM automation",
      "workflow automation",
      "RunOnAuto",
      baseDescription,
    ],
  };
}
