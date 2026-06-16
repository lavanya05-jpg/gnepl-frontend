import React from "react";

export default function Hero() {
  const handleScrollDown = () => {
    const target = document.getElementById("about");
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen bg-brand-dark overflow-hidden flex items-center"
    >
      {/* Background image - dummy placeholder */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?q=80&w=2000&auto=format&fit=crop"
          alt="Battery energy storage container"
          className="w-full h-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-brand-dark via-brand-dark/80 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark/40" />
      </div>

      {/* Vertical Scroll Down button */}
      <button
        type="button"
        onClick={handleScrollDown}
        aria-label="Scroll down to About section"
        className="hidden md:flex absolute left-6 bottom-10 flex-col items-center gap-3 z-30 cursor-pointer group bg-transparent border-none p-0"
      >
        <span
          className="text-brand-mint text-xs font-semibold tracking-widest group-hover:text-white transition-colors pointer-events-none"
          style={{ writingMode: "vertical-rl" }}
        >
          SCROLL DOWN
        </span>
        <span className="w-px h-16 bg-brand-mint/50 group-hover:bg-white/70 transition-colors pointer-events-none" />
      </button>

      {/* Content */}
      <div className="relative z-10 px-6 md:px-10 lg:px-16 max-w-3xl pt-32">
        <h1 className="text-white font-extrabold italic text-4xl sm:text-5xl lg:text-6xl leading-tight">
          Building What Powers The Next India
        </h1>
        <p className="text-white/80 text-base md:text-lg mt-6 max-w-xl">
          Advanced Battery Energy Storage Systems for renewable integration,
          energy optimization, and grid resilience.
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <a
            href="#solutions"
            className="bg-brand-mint text-brand-dark font-semibold px-7 py-3.5 rounded-md hover:bg-brand-mintdark transition-colors"
          >
            Explore Solutions
          </a>
          <a
            href="#contact"
            className="bg-white text-brand-dark font-semibold px-7 py-3.5 rounded-md hover:bg-white/90 transition-colors"
          >
            Request Consultation
          </a>
        </div>
      </div>

      {/* Live Energy Monitoring card */}
      <div className="hidden md:flex absolute bottom-8 right-8 z-10 bg-brand-green-800/95 rounded-lg overflow-hidden max-w-md shadow-xl">
        <div className="p-5 max-w-[230px]">
          <h3 className="text-brand-mint font-bold text-base mb-2">
            Live Energy Monitoring
          </h3>
          <p className="text-white/70 text-xs leading-relaxed">
            Track real-time energy consumption, performance metrics, and
            system health through an interactive dashboard for smarter
            energy management.
          </p>
          <a
            href="#insights"
            className="inline-block text-brand-mint text-xs font-semibold mt-3"
          >
            Check...
          </a>
        </div>
        <img
          src="https://images.unsplash.com/photo-1558002038-1055907df827?q=80&w=400&auto=format&fit=crop"
          alt="Energy monitoring dashboard panel"
          className="w-32 object-cover"
        />
      </div>

      {/* Chat bubble */}
      <button
        className="absolute bottom-8 right-8 md:bottom-[19rem] md:right-10 z-20 w-14 h-14 rounded-full bg-brand-mint flex items-center justify-center shadow-lg"
        aria-label="Chat with us"
      >
        <svg className="w-7 h-7 text-brand-dark" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.04 2 11c0 2.61 1.42 4.94 3.61 6.55L5 22l4.46-1.55c.83.18 1.69.27 2.54.27 5.52 0 10-4.04 10-9S17.52 2 12 2z" />
        </svg>
      </button>
    </section>
  );
}
