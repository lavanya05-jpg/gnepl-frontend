import React, { useState } from "react";

const ADVANTAGES = [
  {
    title: "Backed By Industrial Legacy",
    content:
      "Decades of industrial expertise from Godawari Power & Ispat Limited underpin GNEPL's execution capability and credibility.",
  },
  {
    title: "Integrated Energy Solutions",
    content:
      "End-to-end energy storage solutions spanning manufacturing, deployment, and lifecycle management.",
  },
  {
    title: "Strong Execution Expertise",
    content:
      "Proven project delivery track record across industrial and infrastructure-scale initiatives.",
  },
  {
    title: "Focused On Reliability & Safety",
    content:
      "Engineering systems designed around rigorous safety standards and long-term reliability.",
  },
  {
    title: "Future-Ready Manufacturing Vision",
    content:
      "Scalable manufacturing infrastructure built to meet India's growing clean energy demand.",
  },
  {
    title: "Strategic Technology Partnerships",
    content:
      "Collaborations with leading global technology and supply chain partners to stay ahead of innovation.",
  },
];

export default function Advantage() {
  const [openIndex, setOpenIndex] = useState(null);

  const toggle = (i) => setOpenIndex(openIndex === i ? null : i);

  return (
    <section className="relative bg-brand-green-700 pt-20 pb-0 px-6 md:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-[1fr_2fr] gap-12 pb-24">
        <div>
          <p className="text-brand-mint/80 text-xs font-semibold tracking-[0.2em] mb-3">
            WHY GNEPL...
          </p>
          <h2 className="text-white font-extrabold italic text-3xl md:text-4xl leading-tight">
            The GNEPL Advantage
          </h2>
        </div>

        <div>
          {ADVANTAGES.map((item, i) => (
            <div key={item.title} className="border-b border-white/20">
              <button
                onClick={() => toggle(i)}
                className="w-full flex items-center justify-between py-5 text-left"
              >
                <span className="text-white font-medium text-lg md:text-xl">
                  {item.title}
                </span>
                <svg
                  className={`w-5 h-5 text-brand-mint flex-shrink-0 transition-transform ${
                    openIndex === i ? "rotate-180" : ""
                  }`}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                >
                  <path d="M6 9l6 6 6-6" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              {openIndex === i && (
                <p className="text-white/70 text-sm md:text-base pb-5 pr-10">
                  {item.content}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Bottom giant wordmark */}
      <div className="bg-brand-dark rounded-t-[3rem] pt-10 pb-6 px-6 md:px-10 lg:px-16">
        <h3 className="text-brand-mint font-extrabold text-6xl md:text-8xl tracking-tight">
          LOGO
        </h3>
      </div>
    </section>
  );
}
