import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { renderDetail, slugs, projects } from "../../../lib/site.mjs";
export function generateStaticParams() {
  return slugs.map((slug: string) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x: { slug: string }) => x.slug === slug);
  if (!p)
    return {
      title: "Project not found",
      robots: { index: false, follow: false },
    };
  const title = `${p.title.replace(" (BETA)", "")} — Behind the Build`;
  const description =
    p.summary || p.description || `Explore ${p.title} by Shubham Kumar Singh`;
  return {
    title,
    description,
    alternates: { canonical: `/work/${slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `/work/${slug}`,
      images: [
        {
          url: "/og-image.png",
          width: 1200,
          height: 630,
          alt: `${p.title} by Shubham Kumar Singh`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/og-image.png"],
    },
  };
}
export default async function Project({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const html = renderDetail(slug);
  if (!html) notFound();
  return <div dangerouslySetInnerHTML={{ __html: html }} />;
}
