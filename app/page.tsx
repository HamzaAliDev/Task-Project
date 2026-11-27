import Nav from "@/components/landing/nav";
import Hero from "@/components/landing/hero";
import LogoCloud from "@/components/landing/logo-cloud";
import Features from "@/components/landing/features";
import HowItWorks from "@/components/landing/how-it-works";
import Showcase from "@/components/landing/showcase";
import Testimonials from "@/components/landing/testimonials";
import Pricing from "@/components/landing/pricing";
import Faq from "@/components/landing/faq";
import Footer from "@/components/landing/footer";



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
