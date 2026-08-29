export default function StructuredData() {
  // Schema.org structured data untuk LocalBusiness
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "CafeOrCoffeeShop",
    name: "Kopi Senja",
    description: "Specialty coffee shop di Jakarta yang menyajikan kopi single origin dari petani lokal Indonesia.",
    url: "https://kopisenja.vercel.app",
    logo: "/kopi-senja-hero.jpg",
    image: "kopi-senja-hero.jpg",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Senja Indah No. 42",
      addressLocality: "Jakarta Selatan",
      postalCode: "12345",
      addressCountry: "ID",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: -6.2088,
      longitude: 106.8456,
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "07:00",
        closes: "22:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "08:00",
        closes: "23:00",
      },
    ],
    priceRange: "$$",
    servesCuisine: "Coffee",
    telephone: "+6283171125662",
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}