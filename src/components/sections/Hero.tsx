import { ArrowRight } from 'lucide-react';
import { asset, hero } from '../../data/content';

export function Hero() {
  const [projectsLabel, emailLabel] = hero.buttons;

  return (
    <section id="top" className="framed hero">
      <div>
        <span className="hero-label">{hero.label}</span>
        <h1 className="fade-text">{hero.heading}</h1>
        <p className="max-w-[430px] text-[18.5px] text-soft">{hero.text}</p>
        <div className="mt-8 flex flex-wrap gap-3 md:mt-[34px]">
          <a className="btn" href="#projects">
            {projectsLabel}
            <ArrowRight size={19} className="flex-none" aria-hidden="true" />
          </a>
          <a className="btn btn-outline" href="#contact">
            {emailLabel}
          </a>
        </div>
      </div>
      <img src={asset(hero.photo)} width={960} height={960} alt={hero.photoAlt} />
    </section>
  );
}
