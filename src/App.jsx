import { useState, useEffect } from "react";
import { Navbar } from "./components/Navbar/Navbar";
import { Hero } from "./components/Hero/Hero";
import { About } from "./components/About/About";
import { Skills } from "./components/Skills/Skills";
import { Experience } from "./components/Experience/Experience";
import { Projects } from "./components/Projects/Projects";
import { Notes } from "./components/Notes/Notes";
import { Contact } from "./components/Contact/Contact";
import { Footer } from "./components/Footer/Footer";
import { CommandPalette } from "./components/common/CommandPalette";
import styles from "./App.module.css";

function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [activeNoteId, setActiveNoteId] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <div className={styles.appContainer}>
      <Navbar />
      <main id="main-content">
        <Hero onOpenNote={setActiveNoteId} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Notes activeNoteId={activeNoteId} onSelectNote={setActiveNoteId} />
        <Contact />
      </main>
      <Footer />
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
      />
    </div>
  );
}

export default App;
