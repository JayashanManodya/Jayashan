import { footer } from '../../data/content';

export function Footer() {
  return (
    <footer className="framed bar site-footer">
      <span>{footer.left}</span>
      <span lang="si">{footer.right}</span>
    </footer>
  );
}
