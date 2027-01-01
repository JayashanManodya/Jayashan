import content from './content.json';

// All the text, links, colours and picture paths live in content.json. Edit that file to change the page.

/** What the pop-up shows. Both the cards and the short list have it. */
export interface ProjectInfo {
  name: string;
  field?: string;
  text?: string;
  headline?: string;
  tools: string;
  picture: string | null;
  cardColour: string;
  glowColour: string;
  details: {
    about: string[];
    features: { title: string; text: string }[];
    stepsTitle?: string;
    steps?: string[];
    stack: { name: string; tools: string }[];
    links: { label: string; url: string }[];
  };
}

export interface Project extends ProjectInfo {
  order: number;
  field: string;
  headline: string;
  facts: { title: string; text: string }[];
  /** Shown as a small chat drawing when there is no picture. */
  chat?: string[];
}

export const { nav, hero, toolStrip, whatIDo, experience, tools, writing, certificates, contact, footer } = content;
export const projects = content.projects as {
  heading: string;
  cards: Project[];
  shortList: ProjectInfo[];
  popupHeadings: { features: string; stack: string };
};

/** Turns a path such as "assets/hero.webp" into a URL that respects VITE_BASE_PATH. */
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}/${path}`;
