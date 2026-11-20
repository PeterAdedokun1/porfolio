import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Marquee from "@/components/Marquee";
import Work from "@/components/Work";
import Hackathons from "@/components/Hackathons";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";

export default function Home() {
  return (
    <Motion>
      <Header />
      <main>
        <Hero />
        <Marquee />
        <Work />
        <Hackathons />
        <About />
        <Contact />
      </main>
      <Footer />
    </Motion>
  );
}
