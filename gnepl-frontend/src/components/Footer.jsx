import React from "react";

export default function Footer() {
  return (
    <footer id="contact" className="bg-brand-dark border-t border-white/10 py-12 px-6 md:px-10 lg:px-16">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between gap-10">
        <div>
          <span className="bg-brand-mint text-brand-dark font-extrabold text-lg px-5 py-2.5 rounded-md inline-block mb-4">
            LOGO
          </span>
          <p className="text-white/60 text-sm max-w-xs">
            Building advanced Battery Energy Storage Systems for a clean
            energy future.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 text-sm">
          <div>
            <h4 className="text-white font-semibold mb-3">Company</h4>
            <ul className="space-y-2 text-white/60">
              <li>About Us</li>
              <li>About GPIL</li>
              <li>Careers</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Explore</h4>
            <ul className="space-y-2 text-white/60">
              <li>Solutions</li>
              <li>Technology</li>
              <li>Data & Insights</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-3">Get in Touch</h4>
            <ul className="space-y-2 text-white/60">
              <li>contact@gnepl.com</li>
              <li>Raipur, India</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-10 pt-6 border-t border-white/10 text-white/40 text-xs">
        © {new Date().getFullYear()} All rights reserved.
      </div>
    </footer>
  );
}
