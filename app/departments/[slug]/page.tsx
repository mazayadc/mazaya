import type { Metadata } from "next";
import { notFound } from "next/navigation";
import JsonLd from "@/components/JsonLd";
import ServicePageClient from "@/components/service/ServicePageClient";
import { getServicePage, servicePages } from "@/lib/servicePages";

type PageProps = {
  params: { slug: string };
};

export function generateStaticParams() {
  return servicePages.map((page) => ({ slug: page.slug }));
}

export function generateMetadata({ params }: PageProps): Metadata {
  const page = getServicePage(params.slug);
  if (!page) return {};
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    alternates: {
      canonical: `https://www.mazayadc.com/departments/${page.slug}`,
    },
    openGraph: {
      title: `${page.h1} | Mazaya Dental Center`,
      description: page.metaDescription,
      url: `https://www.mazayadc.com/departments/${page.slug}`,
      type: "website",
    },
  };
}

export default function ServiceDepartmentPage({ params }: PageProps) {
  const page = getServicePage(params.slug);
  if (!page) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    name: page.h1,
    description: page.metaDescription,
    url: `https://www.mazayadc.com/departments/${page.slug}`,
    about: {
      "@type": "MedicalProcedure",
      name: page.title,
      bodyLocation: "Mouth",
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <ServicePageClient page={page} />
    </>
  );
}
