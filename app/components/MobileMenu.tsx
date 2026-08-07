"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

interface NavLink {
  name: string;
  href: string;
}

export default function MobileMenu({ links }: { links: NavLink[] }) {
  const [open, setOpen] = useState(false);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        className="flex items-center justify-center w-10 h-10 rounded-full border border-slate-900/10 bg-white/70 text-slate-900 transition-colors hover:bg-white active:scale-95"
      >
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          aria-hidden="true"
        >
          {open ? (
            <path d="M6 6l12 12M18 6L6 18" />
          ) : (
            <path d="M4 7h16M4 12h16M4 17h16" />
          )}
        </svg>
      </button>

      {open && (
        <>
          {/* Backdrop: tap outside to close */}
          <div
            className="fixed inset-0 z-40 bg-slate-900/20 backdrop-blur-[2px] md:hidden"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="fixed inset-x-0 top-20 z-50 bg-stone-50/95 backdrop-blur-[10px] border-b border-slate-900/5 px-6 py-6 shadow-xl md:hidden">
          <nav className="flex flex-col gap-1">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-base font-medium text-slate-700 rounded-xl hover:bg-white hover:text-sky-950 transition-colors"
              >
                {link.name}
              </Link>
            ))}
            <Link
              href="#"
              onClick={() => setOpen(false)}
              className="mt-3 inline-flex items-center justify-center gap-3 px-5 py-3 bg-[#0A2540] hover:bg-[#061427] text-white text-sm font-medium rounded-full transition-colors"
            >
              <span>Get started</span>
              <span className="flex items-center justify-center w-5 h-5 bg-[#00B8C8] rounded-md text-slate-900">
                →
              </span>
            </Link>
          </nav>
          </div>
        </>
      )}
    </div>
  );
}
