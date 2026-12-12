import { services } from "@/utils/data/studio";

// Tells search engines who MeremLab is and what it offers (schema.org JSON-LD).
const data = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": "https://meremlab.dev/#studio",
      name: "MeremLab",
      url: "https://meremlab.dev",
      logo: "https://meremlab.dev/icon.png",
      image: "https://meremlab.dev/opengraph-image.png",
      slogan: "Make your brand impossible to scroll past.",
      description: "Photography, web design and cloud hosting studio for weddings, events, brands and startups.",
      founder: { "@id": "https://meremlab.dev/#founder" },
      areaServed: ["CA", "NG"],
      knowsAbout: ["Wedding photography", "Event photography", "Brand photography", "Web design", "Web development", "AWS cloud hosting"],
      sameAs: [
        "https://www.youtube.com/channel/UCn79XFs0TL-DiSfL5Dhfzbw",
        "https://meremlab.substack.com",
        "https://github.com/MeremArt",
        "https://www.linkedin.com/in/franklin-ugo-23910916b/",
      ],
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "MeremLab services",
        itemListElement: services.map((service) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name: service.name, description: service.summary },
        })),
      },
    },
    {
      "@type": "Person",
      "@id": "https://meremlab.dev/#founder",
      name: "Ugo Franklin",
      jobTitle: "Founder",
      worksFor: { "@id": "https://meremlab.dev/#studio" },
    },
  ],
};

function StructuredData() {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }} />;
}

export default StructuredData;
