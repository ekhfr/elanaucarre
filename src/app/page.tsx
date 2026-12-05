import { Hero } from "@/components/sections/Hero";
import { Parcours } from "@/components/sections/Parcours";
import { Formule } from "@/components/sections/Formule";
import { Deroulement } from "@/components/sections/Deroulement";
import { Gallery } from "@/components/sections/Gallery";
import { CTA } from "@/components/sections/CTA";

export default function Home() {
  return (
    <div className="min-h-screen">
      <Hero />
      <Parcours />
      <Formule />
      <Deroulement />
      <Gallery />
      <CTA />
    </div>
  );
}