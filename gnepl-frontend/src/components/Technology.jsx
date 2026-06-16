import React from "react";

const TECH_TAGS = [
  "Advanced Battery Management Systems (BMS)",
  "Thermal runaway protection",
  "Intelligent EMS integration",
  "Modular & scalable architecture",
  "Grid-tied & off-grid compatibility",
  "Remote monitoring & diagnostics",
  "Predictive maintenance",
  "Cybersecurity-hardened controls",
];

export default function Technology() {
  return (
    <section id="technology" className="bg-brand-darker py-20 px-6 md:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto">
        <p className="text-white/60 text-xs font-semibold tracking-[0.2em] mb-3">
          GNEPL...
        </p>
        <h2 className="text-brand-mint font-extrabold italic text-3xl md:text-4xl leading-tight mb-6">
          Technology & Partnerships
        </h2>
        <p className="text-white/80 text-sm md:text-base leading-relaxed max-w-xl mb-12">
          As part of its long-term energy storage strategy, GNEPL has also
          entered into a strategic long-term agreement with Tier One Cell
          Supplier from China for advanced battery cell supply chain
          collaboration.
        </p>

        {/* Diagram placeholder */}
        <div className="flex justify-center mb-14">
          <img
            src="https://images.unsplash.com/photo-1620283085439-39620a1e21c6?q=80&w=900&auto=format&fit=crop"
            alt="Battery energy storage technology diagram"
            className="rounded-xl max-h-[420px] object-cover w-full max-w-3xl opacity-90"
          />
        </div>

        {/* Tag grid - alternating mint/dark like design */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {TECH_TAGS.map((tag, i) => (
            <div
              key={tag}
              className={`rounded-xl px-6 py-6 text-sm md:text-base font-semibold flex items-center justify-center text-center min-h-[90px] ${
                i % 2 === 0
                  ? "bg-brand-mint text-brand-dark"
                  : "bg-brand-green-800 text-brand-mint"
              }`}
            >
              {tag}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
