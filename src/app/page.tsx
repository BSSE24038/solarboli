import type { Metadata } from "next";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { OfferComparisonSection } from "@/components/sections/OfferComparisonSection";
import { NetBillingEstimatorSection } from "@/components/sections/NetBillingEstimatorSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { InstallersSection } from "@/components/sections/InstallersSection";
import { RoadmapFaqSection } from "@/components/sections/RoadmapFaqSection";
import { FinalCtaSection } from "@/components/sections/FinalCtaSection";
import { MobileStickyCta } from "@/components/sections/MobileStickyCta";
import { ScrollProgressLine } from "@/components/ui/scroll-progress-line";

export const metadata: Metadata = {
  title: "SolarBoli — One request. Comparable solar offers.",
  description:
    "Compare standardized rooftop solar quotes in Lahore. Submit one free request, get up to three verified installers' offers in the same format, and choose.",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "SolarBoli — One request. Comparable solar offers.",
    description:
      "Compare standardized rooftop solar quotes in Lahore. Submit one free request and get up to three comparable offers.",
    url: "/",
  },
  twitter: {
    card: "summary_large_image",
    title: "SolarBoli — One request. Comparable solar offers.",
    description:
      "Compare standardized rooftop solar quotes in Lahore without calling five shops.",
  },
};

export default function HomePage() {
  return (
    <>
      <ScrollProgressLine />
      <HeroSection />
      <ProblemSection />
      <HowItWorksSection />
      <OfferComparisonSection />
      <NetBillingEstimatorSection />
      <TrustSection />
      <InstallersSection />
      <RoadmapFaqSection />
      <FinalCtaSection />
      <MobileStickyCta />
    </>
  );
}
