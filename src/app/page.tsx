import { Hero } from "@/components/hero";
import { Nav } from "@/components/nav";
import {
  About,
  Archive,
  Contact,
  Experience,
  Measures,
  Statement,
  WorkIntro,
} from "@/components/home-sections";
import { PushPullStory, TendedStory } from "@/components/stories";

export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Nav home />
      <main id="main" tabIndex={-1}>
        <Hero />
        <Statement />
        <Measures />
        <WorkIntro />
        <TendedStory />
        <PushPullStory />
        <Experience />
        <Archive />
        <About />
        <Contact />
      </main>
    </>
  );
}
