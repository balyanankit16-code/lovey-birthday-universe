import React, { useState } from "react";
import { Menu, X } from "lucide-react";
import { SITE_CONFIG } from "../data/config";

const NAV_LINKS = [
  { label: "Memories", href: "#memories" },
  { label: "Timeline", href: "#timeline" },
  { label: "Fights & Chaos", href: "#fight-and-stay" },
  { label: "10 Gifts", href: "#gifts" },
  { label: "10 Reasons", href: "#reasons" },
  { label: "Secret Letter", href: "#letter" },
  { label: "Cake & Quiz", href: "#cake" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 w-full cosmic-glass border-b border-indigo-400/15">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Brand / Nickname */}
        <a
          href="#top"
          className="font-display font-bold text-base sm:text-lg tracking-tight text-white flex items-center gap-2"
        >
          <span>{SITE_CONFIG.shortNickname}&apos;s Universe</span>
          <span>💗🧿</span>
        </a>

        {/* Desktop Links */}
        <nav className="hidden lg:flex items-center gap-1">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="px-3 py-2 rounded-lg text-sm font-medium text-slate-300 hover:text-white hover:bg-white/5 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          className="lg:hidden p-2.5 rounded-xl text-slate-200 hover:text-white hover:bg-white/10 transition cursor-pointer min-w-[44px] min-h-[44px] flex items-center justify-center"
        >
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Dropdown Drawer */}
      {mobileOpen && (
        <nav className="lg:hidden px-4 pb-5 pt-2 border-t border-indigo-400/10 bg-[#080d22]/95 backdrop-blur-xl flex flex-col gap-1.5">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:text-white hover:bg-white/10 transition"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
}