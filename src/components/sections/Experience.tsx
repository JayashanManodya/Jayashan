import { CSSProperties, PointerEvent, useEffect, useRef, useState } from 'react';
import { experience } from '../../data/content';

// Stops items flashing open when the mouse only passes over them.
const OPEN_DELAY_MS = 90;

export function Experience() {
  const [openItem, setOpenItem] = useState<number | null>(null);
  const mouse = useRef({ x: -1, y: -1 });
  const wanted = useRef<number | null>(null);
  const timer = useRef<number>();

  useEffect(() => () => window.clearTimeout(timer.current), []);

  // Only a real mouse move counts, so the page scrolling under a still mouse opens nothing.
  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || (e.clientX === mouse.current.x && e.clientY === mouse.current.y)) return;
    mouse.current = { x: e.clientX, y: e.clientY };

    const item = (e.target as Element).closest<HTMLElement>('[data-item]');
    if (!item) return;
    const index = Number(item.dataset.item);
    if (index === wanted.current) return;

    wanted.current = index;
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setOpenItem(index), OPEN_DELAY_MS);
  };

  const handleLeave = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    window.clearTimeout(timer.current);
    wanted.current = null;
    setOpenItem(null);
  };

  const handleTap = (index: number) => {
    if (window.matchMedia('(hover: none)').matches) {
      setOpenItem((open) => (open === index ? null : index));
    }
  };

  return (
    <section id="experience" className="framed">
      <h2 className="fade-text">{experience.heading}</h2>
      <div className="mt-12" onPointerMove={handleMove} onPointerLeave={handleLeave}>
        {experience.items.map((item, i) => (
          <div
            key={item.company}
            data-item={i}
            tabIndex={0}
            className={`job ${openItem === i ? 'is-open' : ''}`}
            style={
              { '--ink': item.companyColour, '--card': item.cardColour, '--glow': item.glowColour } as CSSProperties
            }
            onFocus={(e) => {
              if (e.currentTarget.matches(':focus-visible')) setOpenItem(i);
            }}
            onBlur={(e) => {
              // Moving to another item: that item opens itself. Closing here would shift the page under the finger.
              if (!e.relatedTarget?.closest('[data-item]')) setOpenItem(null);
            }}
            onClick={() => handleTap(i)}
          >
            <time>{item.dates}</time>
            <div>
              <div className="job-fold job-company">
                <p>{item.company}</p>
              </div>
              <h3>{item.role}</h3>
              <div className="job-fold job-short">
                <p>
                  <b>{item.company}.</b> {item.shortText}
                </p>
              </div>
              <div className="job-fold job-details">
                <div>
                  <ul>
                    {item.hoverDetails.map((detail) => (
                      <li key={detail}>{detail}</li>
                    ))}
                  </ul>
                  {item.hoverTags.map((tag) => (
                    <em key={tag}>{tag}</em>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
