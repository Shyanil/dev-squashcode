import { ThreeRoot } from "@/components/three/ThreeRoot";
import { Cursor } from "@/components/ui/Cursor";
import { StageDots } from "@/components/ui/StageDots";
import { Preloader } from "@/components/sections/Preloader";
import { Nav } from "@/components/sections/Nav";
import { Hero } from "@/components/sections/Hero";
import { TrustedBy } from "@/components/sections/TrustedBy";
import { Intro } from "@/components/sections/Intro";
import { Services } from "@/components/sections/Services";
import { Work } from "@/components/sections/Work";
import { Why } from "@/components/sections/Why";
import { GrowthCalculator } from "@/components/sections/GrowthCalculator";
import { Testimonials } from "@/components/sections/Testimonials";
import { ClientBrands } from "@/components/sections/ClientBrands";
import { Awards } from "@/components/sections/Awards";
import { LatestInsights } from "@/components/sections/LatestInsights";
import { FinalCta } from "@/components/sections/FinalCta";
import { Footer } from "@/components/sections/Footer";

export default function HomePage() {
  return (
    <>
      <Preloader />
      <Cursor />
      <StageDots />
      <Nav />
      <ThreeRoot>
        <main id="main" className="homepage">
          <Hero />
          <TrustedBy homepage />
          <Intro />
          <Services />
          <Work />
          <GrowthCalculator />
          <Why />
          <Testimonials title="Client reviews" index="06" />
          <ClientBrands />
          <Awards />
          <FinalCta title="Plan your launch" />
          <LatestInsights />
        </main>
        <Footer />
      </ThreeRoot>
    </>
  );
}
