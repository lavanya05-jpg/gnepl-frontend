import React from "react";

export default function About() {
  return (
    <section
      id="about"
      className="relative bg-gradient-to-b from-brand-green-900 via-brand-green-800 to-brand-dark py-28 px-6 md:px-10 lg:px-16 overflow-hidden"
    >
      {/* Decorative glow swirl */}
      <div className="absolute -left-40 top-0 w-[700px] h-[700px] rounded-full bg-brand-mint/20 blur-3xl" />
      <div className="absolute -left-20 top-10 w-[500px] h-[500px] rounded-full border-[60px] border-brand-mint/10" />

      <div className="relative z-10 max-w-2xl ml-auto">
        <p className="text-white/70 text-xs font-semibold tracking-[0.2em] mb-3">
          ABOUT US...
        </p>
        <h2 className="text-white font-extrabold italic text-3xl md:text-4xl lg:text-5xl leading-tight mb-6">
          Making Renewable Energy Work Harder
        </h2>
        <p className="text-white/80 text-sm md:text-base leading-relaxed mb-5">
          Godawari New Energy Private Limited (GNEPL) is a wholly-owned
          subsidiary of Godawari Power & Ispat Limited established to build
          advanced Battery Energy Storage Systems and future-ready clean
          energy infrastructure for India's evolving energy ecosystem.
        </p>
        <p className="text-white/80 text-sm md:text-base leading-relaxed mb-8">
          Backed by decades of industrial expertise and execution excellence,
          GNEPL is focused on delivering intelligent, reliable, and scalable
          energy storage solutions for industrial, commercial, renewable, and
          utility-scale applications.
        </p>
        <a
          href="#more"
          className="inline-block bg-brand-mint text-brand-dark font-semibold px-7 py-3.5 rounded-md hover:bg-brand-mintdark transition-colors"
        >
          Explore More
        </a>
      </div>
    </section>
  );
}
