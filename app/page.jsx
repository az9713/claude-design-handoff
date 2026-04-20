import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import LogoStrip from "@/components/LogoStrip";
import Services from "@/components/Services";
import Process from "@/components/Process";
import CaseStudies from "@/components/CaseStudies";
import Testimonials from "@/components/Testimonials";
import About from "@/components/About";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import FinalCTA from "@/components/FinalCTA";
import Footer from "@/components/Footer";
import CursorDot from "@/components/CursorDot";

export default function Page() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <LogoStrip />
        <Services />
        <Process />
        <CaseStudies />
        <Testimonials />
        <About />
        <FAQ />
        <Contact />
        <FinalCTA />
      </main>
      <Footer />
      <CursorDot />
    </>
  );
}
