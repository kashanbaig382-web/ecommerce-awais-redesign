
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsMarquee from "@/components/StatsMarquee";
import About from "@/components/About";
import Platforms from "@/components/Platforms";
import Services from "@/components/Services";
import Team from "@/components/Team";
import FAQ from "@/components/FAQ";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
    <Navbar />
    <main>
      <Hero />
      <StatsMarquee />
      <About />
      <Platforms />
      <Services />
      <Team />
      <FAQ />
      <Contact />
      <Footer />
    </main>
    </>
  );
}
