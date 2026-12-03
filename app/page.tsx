import { Suspense } from "react";
import Image from "next/image";
import HeroSection from "@/components/home/HeroSection";
import AboutSection from "@/components/home/AboutSection";
import ServicesSection from "@/components/home/ServicesSection";
import ClientLogos from "@/components/home/ClientLogos";
import ProjectsSection from "@/components/home/ProjectsSection";
import ProcessSection from "@/components/home/ProcessSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ContactFormSection from "@/components/home/ContactFormSection";
import OurTeamMembers from "@/components/home/OurTeamMembers";
import AboutTeam from "@/components/home/AboutTeam";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <ClientLogos />
      <ProjectsSection />
      <ProcessSection />
      <AboutTeam />
      <Suspense
        fallback={
          <div
            aria-hidden="true"
            className="min-h-[520px] w-full bg-[#faf9f7] sm:min-h-[560px] lg:min-h-[580px]"
          />
        }
      >
        <OurTeamMembers />
      </Suspense>
      <TestimonialsSection />
      <ContactFormSection />
    </div>
  );
}
