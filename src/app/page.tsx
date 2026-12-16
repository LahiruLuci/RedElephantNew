import type { Metadata } from "next";
import HeroSection from "./components/HeroSection";
import WhyChooseUs from "./components/WhyChooseUs";
// import StatsSection from "./components/StatsSection"; // HIDDEN 11 Dec 2026 — Tom asked to hide the "Our Track Record" / "Numbers That Tell Our Story" section. NOT removed: StatsSection.tsx is still in the repo. To bring it back, uncomment this import and the <StatsSection /> line below.
import DestinationsSection from "./components/DestinationsSection";
// import TourCategories from "./components/TourCategories"; // replaced by TourPackages tabs
import TourPackages from "./components/TourPackages";
import WellnessSpa from "./components/WellnessSpa";
import WeddingEvents from "./components/WeddingEvents";
import TravelBlog from "./components/TravelBlog";
import PartnersAwards from "./components/PartnersAwards";
import TestimonialsSection from "./components/TestimonialsSection";
import CTASection from "./components/CTASection";
import SEOStructuredData from "./components/seo/SEOStructuredData";
import { siteUrl } from "./site-url";

// Phase 15 keyword split: the homepage owns "private Sri Lanka tours"
// (tailor-made, with driver); /packages owns "Sri Lanka tour packages".
const homeTitle = "Private Sri Lanka Tours | Tailor-Made with Driver";
const homeDescription =
  "Private Sri Lanka tours, tailor-made around you with your own driver — culture, safaris, honeymoons and beaches, crafted by local experts since 2009.";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
  // Absolute title: the layout template would otherwise push this past 65 chars.
  title: { absolute: homeTitle },
  description: homeDescription,
  openGraph: {
    title: homeTitle,
    description: homeDescription,
    images: [
      {
        url: `${siteUrl}/assets/home-page-hero-image.jpg`,
        width: 4097,
        height: 2561,
        alt: "Private Sri Lanka tours — scenic train journey across Nine Arches Bridge",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [`${siteUrl}/assets/home-page-hero-image.jpg`],
  },
};

// Organisation schema. sameAs is intentionally omitted: the only Facebook URL
// in the code is a /share/ link (not a profile URL), and no real
// Instagram/TripAdvisor URLs are known yet.
const organisationJsonLd = {
  "@context": "https://schema.org",
  "@type": "TravelAgency",
  name: "Red Elephant Travels & Tours",
  url: siteUrl,
  description: homeDescription,
  foundingDate: "2009",
  telephone: "+94 77 315 71 71",
  email: "redelephant.trv@gmail.com",
  address: {
    "@type": "PostalAddress",
    streetAddress: "50/5 Rajamahavihara Road, Mirihana",
    addressLocality: "Kotte",
    addressCountry: "LK",
  },
  areaServed: "Sri Lanka",
};

export default function Home() {
  return (
    <>
      <SEOStructuredData data={organisationJsonLd} />
      <main style={{ minHeight: "100vh", width: "100%", overflowX: "hidden" }}>
      <HeroSection />
      <WhyChooseUs />
      {/* <StatsSection /> — HIDDEN 11 Dec 2026, not removed. See the import above to bring it back. */}
      {/* <DestinationsSection /> */}
      {/* <TourCategories /> — covered by TourPackages tab filter */}
      <TourPackages />
      <WellnessSpa />
      <WeddingEvents />
      <TravelBlog />
      {/* <PartnersAwards /> */}
      <TestimonialsSection />
      <CTASection />
      </main>
    </>
  );
}
