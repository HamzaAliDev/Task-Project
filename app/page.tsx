import Nav from "@/components/sections/nav";
import Hero from "@/components/sections/hero";
import LogoCloud from "@/components/sections/logo-cloud";
import Features from "@/components/sections/features";
import HowItWorks from "@/components/sections/how-it-works";
import Showcase from "@/components/sections/showcase";
import Testimonials from "@/components/sections/testimonials";
import Pricing from "@/components/sections/pricing";
import Faq from "@/components/sections/faq";
import Footer from "@/components/sections/footer";


export const metadata = {
  title: "Aurora — Build at the speed of light",
  description:
    "Aurora is the studio for teams that ship faster than the brief.",
};

export default function AuroraPage() {
  return (
    <>
      <Nav />
      <Hero />
      <LogoCloud />
      <Showcase />
      <Features />
      <HowItWorks />
      <Pricing />
      <Testimonials />
      <Faq />
      <Footer />
    </>
  );
}
