import React from "react";
import { impactCards } from "../data/impact";

export default function Sustainability() {
  return (
    <section id="sustainability" className="bg-brand-darker py-20 px-6 md:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-white/60 text-xs font-semibold tracking-[0.2em] mb-3">
            SUSTAINABILITY IMPACT
          </p>
          <h2 className="text-white font-extrabold italic text-3xl md:text-4xl">
            Powering A More Sustainable Future
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {impactCards.map((card) => (
            <div
              key={card.title}
              className="rounded-xl overflow-hidden flex h-44"
            >
              <img
                src={card.image}
                alt={card.title}
                className="w-1/2 h-full object-cover"
              />
              <div
                className={`w-1/2 h-full flex items-center px-5 ${
                  card.accent === "mint" ? "bg-brand-mint" : "bg-white"
                }`}
              >
                <h3 className="text-brand-green-700 font-extrabold italic text-base md:text-lg leading-snug">
                  {card.title}
                </h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
