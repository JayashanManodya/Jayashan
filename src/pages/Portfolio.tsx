import { Navbar } from '../components/ui/Navbar';
import { Hero } from '../components/sections/Hero';
import { ToolStrip } from '../components/sections/ToolStrip';
import { WhatIDo } from '../components/sections/WhatIDo';
import { Projects } from '../components/sections/Projects';
import { Experience } from '../components/sections/Experience';
import { Tools } from '../components/sections/Tools';
import { Writing } from '../components/sections/Writing';
import { Contact } from '../components/sections/Contact';
import { Footer } from '../components/sections/Footer';

export function Portfolio() {
  return (
    <>
      <Navbar />
      {/* Do not put overflow hidden, auto or scroll on this frame: it stops the project cards sticking. */}
      <main className="mx-auto w-[min(1720px,100%-clamp(32px,4vw,72px))] border-x border-line md:mb-[50px]">
        <Hero />
        <ToolStrip />
        <WhatIDo />
        <Projects />
        <Experience />
        <Tools />
        <Writing />
        <Contact />
        <Footer />
      </main>
    </>
  );
}
