import { asset, tools } from '../../data/content';

export function Tools() {
  return (
    <section id="tools" className="framed">
      <h2 className="fade-text">{tools.heading}</h2>
      <div className="tool-groups">
        {tools.groups.map((group) => (
          <div key={group.name}>
            <img src={asset(group.icon)} width={28} height={28} alt="" />
            <h3 className="mb-3 mt-7 text-[25px] md:mt-5">{group.name}</h3>
            <p className="leading-[1.7] text-soft">{group.tools.join(', ')}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
