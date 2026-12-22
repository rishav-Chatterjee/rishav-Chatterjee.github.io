"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { ThemeToggle } from "@/components/theme-toggle";
import { RESUME_FILENAME, RESUME_PATH, navigation, profile } from "@/lib/resume";

export function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header
      className="on-field sticky top-0 z-40 bg-field text-white"
      onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
    >
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <a href="#main" className="text-lg font-bold tracking-tight">
          {profile.name}
        </a>

        <div className="flex items-center gap-1">
          <nav aria-label="Main" className="mr-2 hidden md:flex">
            {navigation.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-lg px-3.5 py-2.5 font-medium transition-colors hover:bg-white/15"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <ThemeToggle />
          <a
            href={RESUME_PATH}
            download={RESUME_FILENAME}
            className="ml-1 hidden rounded-lg bg-white px-4 py-2.5 font-semibold text-[#1b319f] transition-colors hover:bg-note hover:text-[#14182b] md:block"
          >
            Resume
          </a>
          <button
            type="button"
            className="-mr-2 grid size-11 place-items-center rounded-lg md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen(!open)}
          >
            {open ? <X aria-hidden /> : <Menu aria-hidden />}
          </button>
        </div>
      </div>

      {open && (
        <nav
          id="mobile-nav"
          aria-label="Main"
          className="wrap absolute inset-x-0 top-full border-t border-white/20 bg-field pb-5 pt-2 shadow-xl md:hidden"
        >
          {navigation.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setOpen(false)}
              className="block py-3 text-lg font-medium"
            >
              {item.label}
            </a>
          ))}
          <a
            href={RESUME_PATH}
            download={RESUME_FILENAME}
            className="mt-2 block rounded-lg bg-white py-3 text-center font-semibold text-[#1b319f]"
          >
            Download resume
          </a>
        </nav>
      )}
    </header>
  );
}
