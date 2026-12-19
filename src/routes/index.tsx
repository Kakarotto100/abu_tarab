import { createFileRoute } from "@tanstack/react-router";
import { HeroSection } from "@/components/home/HeroSection";
import {
  DisciplinesShowcase,
  FinaleSection,
  FounderSection,
  ManifestoSection,
  MarqueeBand,
  ProcessSection,
  ProjectsStack,
  RegistrationsSection,
  ServicesIndex,
  VoicesSection,
} from "@/components/home/premium/HomeSections";
import { GallerySection } from "@/components/home/premium/GallerySection";
import { ScrollProgress } from "@/components/home/premium/motion";
import { FeaturedHouseVideoSection } from "@/components/FeaturedVideoSections";

const title = "Abbu Turab | Architecture, Construction & Renovation in Lahore";
const description =
  "Government-registered architecture, construction and renovation firm in Lahore. Approved for DHA, Bahria Town, Lake City and all private societies. 12+ years, 300+ projects.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
    ],
  }),
  component: HomePage,
});

function HomePage() {
  return (
    <>
      <ScrollProgress />
      <HeroSection />
      <MarqueeBand />
      <ManifestoSection />
      <GallerySection />
      <DisciplinesShowcase />
      <ProjectsStack />
      <FeaturedHouseVideoSection />
      <ServicesIndex />
      <ProcessSection />
      <FounderSection />
      <RegistrationsSection />
      <VoicesSection />
      <FinaleSection />
    </>
  );
}
