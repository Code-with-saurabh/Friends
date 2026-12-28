import { useEffect, useState } from "react";
import { useLenis } from "./hooks/useLenis";
import { stopScroll, startScroll } from "./animations/scrollEngine";

import Preloader from "./components/Preloader";
import CustomCursor from "./components/CustomCursor";
import ScrollProgress from "./components/ScrollProgress";
import Nav from "./components/Nav";
import { LightboxProvider } from "./components/Lightbox";

import Hero from "./sections/Hero";
import Story from "./sections/Story";
import Crew from "./sections/Crew";
import MemoryWall from "./sections/MemoryWall";
import Moments from "./sections/Moments";
import Quotes from "./sections/Quotes";
import Exhibition from "./sections/Exhibition";
import Finale from "./sections/Finale";

export default function App() {
  const [ready, setReady] = useState(false);
  useLenis({ enabled: true });

  useEffect(() => {
    if (ready) {
      document.body.classList.remove("no-scroll");
      startScroll();
    } else {
      document.body.classList.add("no-scroll");
      stopScroll();
    }
  }, [ready]);

  return (
    <LightboxProvider>
      <CustomCursor />
      <ScrollProgress total={8} />
      <Nav />

      <main>
        <Hero ready={ready} />
        <Story />
        <Crew />
        <MemoryWall />
        <Moments />
        <Quotes />
        <Exhibition />
        <Finale />
      </main>

      <div className="grain" aria-hidden="true" />
      <Preloader onDone={() => setReady(true)} />
    </LightboxProvider>
  );
}
