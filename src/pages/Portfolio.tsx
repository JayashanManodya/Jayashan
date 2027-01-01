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
      <main>
        <div className="first-screen">
          <div className="page-frame flex flex-auto flex-col border-x border-line">
            <Hero />
            <ToolStrip />
          </div>
        </div>
        {/* Do not put overflow hidden, auto or scroll on this frame: it stops the project cards sticking. */}
        <div className="page-frame page-end mb-6 border-x border-line md:mb-[50px]">
          <WhatIDo />
          <Projects />
          <Experience />
          <Tools />
          <Writing />
          <Contact />
          <Footer />
        </div>
      </main>
    </>
  );
}
