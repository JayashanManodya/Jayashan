import { nav } from '../../data/content';

// The VITE_CV_URL environment variable, when set, wins over the link in content.json.
const cvUrl = import.meta.env.VITE_CV_URL || nav.cvUrl;

export function Navbar() {
  return (
    <nav aria-label="Main" className="site-nav">
      <b>
        <a href="#top">{nav.name}</a>
      </b>
      {nav.links.map((name) => (
        <a key={name} href={`#${name.toLowerCase()}`} className="max-md:hidden">
          {name}
        </a>
      ))}
      <a className="btn min-h-12 md:ml-2" href={cvUrl} target="_blank" rel="noopener noreferrer">
        {nav.button}
      </a>
    </nav>
  );
}
