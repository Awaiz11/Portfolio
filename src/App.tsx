import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import Hero from "./WebHero";
import Marquee from "./components/Marquee";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./WorkShowcase";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import WhatsAppFloat from "./components/WhatsAppFloat";

export default function App() {
  return (
    <div className="grain min-h-screen bg-cream font-sans text-ink antialiased">
      <ScrollProgress />
      <Nav />
      <main>
        <Hero />
        <Projects />
        <Marquee />
        <Skills />
        <About />

        <Contact />
      </main>
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
