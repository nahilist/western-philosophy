import type { Metadata } from "next";
import JsonLd from "@/components/seo/JsonLd";
import { PHILOSOPHER_COURSES } from "@/data/philosophers";
import { buildPageMetadata } from "@/lib/seo/metadata";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { absoluteUrl, cleanPhilosopherName } from "@/lib/seo/site";
import PhilosophersPageClient from "./PhilosophersPageClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Western Philosophers: Lives, Ideas & Major Works",
  description:
    "Explore clear, structured guides to major Western philosophers, their central ideas, historical contexts, primary works, and intellectual influence.",
  path: "/philosophers",
});

export default function PhilosophersPage() {
  const items = [
    { name: "Home", path: "/" },
    { name: "Philosophers", path: "/philosophers" },
  ];
  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/philosophers")}#collection`,
    name: "Western Philosophers",
    description: "A structured directory of major thinkers in the Western philosophical tradition.",
    breadcrumb: breadcrumbSchema(items, `${absoluteUrl("/philosophers")}#breadcrumb`, false),
    mainEntity: {
      "@type": "ItemList",
      itemListElement: PHILOSOPHER_COURSES.map((course, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: cleanPhilosopherName(course.name),
        url: absoluteUrl(`/course/${course.id}`),
      })),
    },
  };

  return (
    <>
      <JsonLd data={collectionSchema} />
      <PhilosophersPageClient />
    </>
  );
}
