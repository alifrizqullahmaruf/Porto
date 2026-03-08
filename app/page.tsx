import Navbar from "./components/Layouts/Navbar";
import Hero from "./components/Layouts/Hero";
import Icons from "./components/Layouts/Icons";
import Projects from "./components/Layouts/Projects";
import AboutMe from "./components/Layouts/AboutMe";
import Services from "./components/Layouts/Services";
import Testimonials from "./components/Layouts/Testimonials";
import Contact from "./components/Layouts/Contact";
import Footer from "./components/Layouts/Footer";

export default function Home() {
  return (
    <main className="relative overflow-hidden">
      {/* NAVBAR */}
      <Navbar />
      {/* HERO */}
      <Hero />
      {/* ICONS */}
      <Icons />
      {/* ABOUT ME */}
      <AboutMe />
      {/* SERVICES */}
      <Services />
      {/* PROJECTS */}
      <Projects />
      {/* TESTIMONIALS */}
      <Testimonials />
      {/* CONTACT */}
      <Contact />
      {/* FOOTER */}
      <Footer />
    </main>
  );
}
