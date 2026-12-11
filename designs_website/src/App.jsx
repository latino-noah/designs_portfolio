import { useCallback, useEffect, useState } from 'react';
import { initLenis, lockScroll, scrollToTarget, ScrollTrigger } from './lib/motion';
import Loader, { shouldPlayIntro } from './components/Loader';
import Cursor from './components/Cursor';
import Nav from './components/Nav';
import Hero from './components/Hero';
import About from './components/About';
import FieldNotes from './components/FieldNotes';
import Work from './components/Work';
import Skills from './components/Skills';
import Route from './components/Route';
import Contact from './components/Contact';

export default function App() {
  // The intro plays once per session; after that the hero runs its own entrance straight away.
  const [playIntro] = useState(shouldPlayIntro);
  const [ready, setReady] = useState(!playIntro);

  useEffect(() => initLenis(), []);

  useEffect(() => {
    lockScroll(!ready);
    if (!ready) return;
    ScrollTrigger.refresh();
    // Arriving from another page via "/#section": glide there once the intro has started.
    const target = window.location.hash && document.querySelector(window.location.hash);
    if (!target) return;
    const id = setTimeout(() => scrollToTarget(target), 600);
    return () => clearTimeout(id);
  }, [ready]);

  // Re-measure once web fonts settle (titles change size when they swap in).
  useEffect(() => {
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
  }, []);

  const onLoaded = useCallback(() => setReady(true), []);

  return (
    <>
      <a className="skip-link" href="#about">
        Skip to content
      </a>
      {playIntro && <Loader onDone={onLoaded} />}
      <Cursor />
      <Nav ready={ready} />
      <main id="main">
        <Hero ready={ready} nameInPlace={playIntro} />
        <About />
        <FieldNotes />
        <Work />
        <Skills />
        <Route />
      </main>
      <Contact />
      <div className="grain" aria-hidden="true" />
    </>
  );
}
