import React from "react";
import { stats } from "../data/stats";

export default function Stats() {
  return (
    <section id="insights" className="bg-brand-green-900 py-16 px-6 md:px-10 lg:px-16">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-6xl mx-auto">
        {stats.map((stat) => (
          <div
            key={stat.title}
            className="bg-brand-dark/60 rounded-xl p-8 md:p-10 min-h-[260px] flex flex-col justify-between"
          >
            <div className="flex items-end gap-2">
              <span className={`text-6xl md:text-7xl font-bold ${stat.valueColor}`}>
                {stat.value}
              </span>
              <span className={`text-xl md:text-2xl font-medium mb-2 ${stat.valueColor}`}>
                {stat.unit}
              </span>
            </div>
            <div>
              <p className="text-white/90 font-semibold text-sm md:text-base">
                {stat.title}
              </p>
              <p className="text-white/60 text-sm md:text-base mt-1">
                {stat.description.replace(stat.title, "").trim() || stat.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
