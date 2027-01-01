import { contact } from '../../data/content';

export function Contact() {
  return (
    <section id="contact" className="framed text-center">
      <h2 className="fade-text contact-heading">{contact.heading}</h2>
      <p className="mb-8 mt-[18px] text-[20px] text-soft">{contact.text}</p>
      <a className="btn contact-email" href={`mailto:${contact.email}`}>
        {contact.email}
      </a>
      <div className="mt-[22px] flex justify-center gap-[30px] font-[550]">
        {Object.entries(contact.links).map(([name, url]) => (
          <a key={name} href={url} target="_blank" rel="noopener noreferrer" className="py-2.5">
            {name}
          </a>
        ))}
      </div>
    </section>
  );
}
