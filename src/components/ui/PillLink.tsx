import { AnchorHTMLAttributes } from 'react';
import { ArrowUpRight } from 'lucide-react';

/** A link made of a rounded label and a round arrow next to it. */
export function PillLink({ children, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  return (
    <a className="pill-link" {...props}>
      <span>{children}</span>
      <span>
        <ArrowUpRight strokeWidth={1.5} aria-hidden="true" />
      </span>
    </a>
  );
}
