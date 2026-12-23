import { About } from "./components/About";
import { Contact } from "./components/Contact";
import { Expertise } from "./components/Expertise";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { Projects } from "./components/Projects";
import { Writing } from "./components/Writing";

export default function App() {
  return (
    <div className="min-h-screen bg-cream text-ink">
      <a
        href="#main"
        className="sr-only z-[100] rounded-md bg-ink px-4 py-2 text-cream focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
      >
        Skip to content
      </a>
      <Header />
      <main id="main">
        <Hero />
        <About />
        <Expertise />
        <div className="relative z-30 bg-paper">
          <Projects />
        </div>
        <Writing />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
