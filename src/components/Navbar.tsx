import { useState } from "react";
import { navigationHrefs, navigationItems } from "../utils/storeData";
import { Button } from "./Button";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-porcelain/20 bg-ink/55 text-porcelain backdrop-blur-md">
      <nav className="section-shell flex h-20 items-center justify-between" aria-label="Primary navigation">
        <a className="focus-ring font-display text-2xl font-semibold" href="#top" aria-label="Rajat Jewellers home">
          Rajat Jewellers
        </a>
        <div className="hidden items-center gap-9 lg:flex">
          {navigationItems.map((item) => (
            <a
              className="focus-ring text-xs font-semibold uppercase tracking-label text-porcelain/80 transition hover:text-champagne"
              href={navigationHrefs[item]}
              key={item}
            >
              {item}
            </a>
          ))}
        </div>
        <div className="hidden lg:block">
          <Button className="border-porcelain/40 bg-porcelain text-ink hover:bg-champagne" variant="secondary">
            Book Visit
          </Button>
        </div>
        <button
          aria-controls="mobile-menu"
          aria-expanded={isOpen}
          aria-label="Toggle navigation menu"
          className="focus-ring flex h-11 w-11 items-center justify-center border border-porcelain/35 lg:hidden"
          onClick={() => setIsOpen((current) => !current)}
          type="button"
        >
          <span className="sr-only">Menu</span>
          <span className="relative block h-4 w-5">
            <span className={`absolute left-0 top-0 h-px w-5 bg-porcelain transition ${isOpen ? "translate-y-2 rotate-45" : ""}`} />
            <span className={`absolute left-0 top-2 h-px w-5 bg-porcelain transition ${isOpen ? "opacity-0" : ""}`} />
            <span className={`absolute left-0 top-4 h-px w-5 bg-porcelain transition ${isOpen ? "-translate-y-2 -rotate-45" : ""}`} />
          </span>
        </button>
      </nav>
      <div
        className={`section-shell grid overflow-hidden transition-all duration-300 lg:hidden ${isOpen ? "max-h-80 pb-6" : "max-h-0"}`}
        id="mobile-menu"
      >
        <div className="flex flex-col gap-4 border-t border-porcelain/20 pt-5">
          {navigationItems.map((item) => (
            <a
              className="focus-ring py-2 text-sm font-semibold uppercase tracking-label text-porcelain/85"
              href={navigationHrefs[item]}
              key={item}
              onClick={() => setIsOpen(false)}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}
