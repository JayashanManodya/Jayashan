import { MousePointer2 } from 'lucide-react';
import { asset, hero } from '../../data/content';
import { PillLink } from '../ui/PillLink';

export function Hero() {
  return (
    <section id="top" className="framed hero">
      <div className="hero-portrait">
        <div className="hero-photo">
          <img src={asset(hero.photo)} width={1080} height={1080} alt={hero.photoAlt} />
        </div>
        <p className="hero-tag is-job">
          <MousePointer2 aria-hidden="true" />
          {hero.jobLabel}
        </p>
        <p className="hero-tag is-study">
          <MousePointer2 aria-hidden="true" />
          {hero.studyLabel}
        </p>
      </div>
      <p className="hero-greeting">{hero.greeting}</p>
      <h1>{hero.heading}</h1>
      <PillLink href="#projects">{hero.button}</PillLink>
    </section>
  );
}
