import { ArrowUpRight } from 'lucide-react';
import { certificates, writing } from '../../data/content';

export function Writing() {
  return (
    <section
      id="writing"
      className="framed grid grid-cols-1 gap-x-16 gap-y-14 md:grid-cols-2"
    >
      <div>
        <h3 className="mb-[22px] text-[36px]">Writing</h3>
        {writing.map((post) => (
          <a
            key={post.url}
            href={post.url}
            target="_blank"
            rel="noopener noreferrer"
            className="list-link flex justify-between gap-5 md:py-[19px]"
          >
            {post.title}
            <ArrowUpRight size={20} strokeWidth={1.8} className="flex-none" aria-hidden="true" />
          </a>
        ))}
      </div>
      <div>
        <h3 className="mb-[22px] text-[36px]">Certificates</h3>
        {certificates.map((certificate) => (
          <a
            key={certificate.url}
            href={certificate.url}
            target="_blank"
            rel="noopener noreferrer"
            className="list-link block md:py-3.5"
          >
            {certificate.title}
            <span className="block font-[450] text-soft">
              {certificate.from}, {certificate.year}
            </span>
          </a>
        ))}
      </div>
    </section>
  );
}
