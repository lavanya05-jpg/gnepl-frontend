import React from "react";
import { solutions } from "../data/solutions";

export default function Solutions() {
  return (
    <section
      id="solutions"
      className="bg-brand-green-900 py-20 px-6 md:px-10 lg:px-16"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Left heading column */}
        <div>
          <p className="text-white/60 text-xs font-semibold tracking-[0.2em] mb-3">
            SOLUTIONS...
          </p>
          <h2 className="text-brand-mint font-extrabold italic text-3xl md:text-4xl leading-tight mb-6">
            Powering Progress. Simplifying Complexity.
          </h2>
        </div>

        {/* Intro + cards column */}
        <div>
          <p className="text-white/80 text-sm md:text-base leading-relaxed mb-8">
            We deliver intelligent energy solutions that accelerate progress
            while simplifying complex energy challenges. From advanced
            storage systems to integrated power infrastructure, our
            expertise ensures reliable, efficient, and future-ready outcomes.
          </p>

          <div className="flex flex-col gap-6 max-h-[600px] overflow-y-auto pr-2 solutions-scroll">
            {solutions.map((item) => (
              <div
                key={item.title}
                className="bg-white rounded-xl p-5 flex gap-5 items-start"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-32 h-32 md:w-36 md:h-36 object-cover rounded-lg flex-shrink-0"
                />
                <div className="flex-1 flex flex-col justify-between min-h-[8rem]">
                  <div>
                    <h3 className="text-brand-green-700 font-bold text-lg mb-2">
                      {item.title}
                    </h3>
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                  <button
                    aria-label={`Learn more about ${item.title}`}
                    className="self-end mt-3 w-9 h-9 rounded-md bg-brand-mint flex items-center justify-center hover:bg-brand-mintdark transition-colors"
                  >
                    <svg
                      className="w-4 h-4 text-brand-dark"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="3"
                    >
                      <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
