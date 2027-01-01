import { asset, whatIDo } from '../../data/content';

export function WhatIDo() {
  return (
    <section className="framed">
      <h2 className="fade-text">{whatIDo.heading}</h2>
      <div className="mt-[52px] grid grid-cols-1 gap-4 min-[521px]:grid-cols-2 min-[901px]:grid-cols-4">
        {whatIDo.items.map((item) => (
          <div key={item.title} className="rounded-[26px] bg-panel px-[22px] pb-7 pt-[22px]">
            <img src={asset(item.picture)} alt="" className="w-full" />
            <h3 className="mb-2 mt-5 text-[24px]">{item.title}</h3>
            <p className="text-[16px] leading-[1.5] text-soft">{item.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
