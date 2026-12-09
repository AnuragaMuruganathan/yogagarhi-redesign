import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Motion from "@/components/Motion";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Courses from "@/components/sections/Courses";
import Campuses from "@/components/sections/Campuses";
import Journey from "@/components/sections/Journey";
import Method from "@/components/sections/Method";
import Teachers from "@/components/sections/Teachers";
import Prakriti from "@/components/sections/Prakriti";
import Retreats from "@/components/sections/Retreats";
import Reviews from "@/components/sections/Reviews";
import Gallery from "@/components/sections/Gallery";
import Faq from "@/components/sections/Faq";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return (
    <>
      <a href="#about" className="skip">
        Skip to content
      </a>
      <Header />
      <main>
        <Hero />
        <About />
        {/* Same order as the menu; each menu item is followed by its related sections. */}
        <Courses />
        <Journey />
        <Method />
        <Campuses />
        <Retreats />
        <Prakriti />
        <Teachers />
        <Reviews />
        <Gallery />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <Motion />
    </>
  );
}
