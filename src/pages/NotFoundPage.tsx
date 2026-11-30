import React from "react";
import { Link } from "react-router-dom";

export const NotFoundPage: React.FC = () => (
  <section className="max-w-2xl mx-auto px-4 py-32 sm:py-40 text-center">
    <p className="text-sm font-semibold text-chili-ink">Error 404</p>
    <h1 className="mt-3 text-4xl sm:text-5xl font-bold tracking-[-0.04em]">We can't find that page</h1>
    <p className="mt-4 text-lg text-slate-500">The link may be old or mistyped. These pages will help.</p>
    <div className="mt-9 flex flex-wrap justify-center gap-3">
      <Link to="/" className="px-5 py-3 rounded-lg bg-slate-900 text-white text-sm font-semibold hover:bg-leaf transition-colors">
        Go to home
      </Link>
      <Link to="/services" className="px-5 py-3 rounded-lg ring-1 ring-black/10 text-sm font-semibold hover:bg-paper-2 transition-colors">
        See all platforms
      </Link>
      <Link to="/pricing" className="px-5 py-3 rounded-lg ring-1 ring-black/10 text-sm font-semibold hover:bg-paper-2 transition-colors">
        View pricing
      </Link>
    </div>
  </section>
);
