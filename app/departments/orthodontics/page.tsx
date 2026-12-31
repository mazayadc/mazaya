import type { Metadata } from "next";
import JsonLd from "@/components/JsonLd";
import OrthodonticsClient from "./OrthodonticsClient";

export const metadata: Metadata = {
  title: "Orthodontics in Isa Town, Bahrain",
  description:
    "Braces and clear aligners for children, teens and adults at Mazaya Dental Center in Isa Town, Bahrain. Treatment is planned around your schedule and your family's.",
  alternates: {
    canonical: "https://www.mazayadc.com/departments/orthodontics",
  },
  openGraph: {
    title: "Orthodontic Care That Fits in With Real Life | Mazaya Dental Center",
    description:
      "Braces and clear aligners for children, teens and adults at Mazaya Dental Center in Isa Town, Bahrain.",
    url: "https://www.mazayadc.com/departments/orthodontics",
    type: "website",
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalWebPage",
  name: "Orthodontic Care That Fits in With Real Life",
  description:
    "Braces and clear aligners for children, teens and adults at Mazaya Dental Center in Isa Town, Bahrain.",
  url: "https://www.mazayadc.com/departments/orthodontics",
  about: {
    "@type": "MedicalProcedure",
    name: "Orthodontics",
    bodyLocation: "Mouth",
  },
};

export default function OrthodonticsPage() {
  return (
    <>
      <JsonLd data={jsonLd} />
      <OrthodonticsClient />
    </>
  );
}
