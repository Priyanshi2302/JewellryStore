import { navigationHrefs, navigationItems } from "../utils/storeData";

export function Footer() {
  return (
    <footer className="bg-ink py-12 text-porcelain" id="contact">
      <div className="section-shell flex flex-col justify-between gap-8 md:flex-row md:items-end">
        <div>
          <a className="focus-ring font-display text-3xl font-semibold" href="#top" aria-label="Rajat Jewellers home">
            Rajat Jewellers
          </a>
          <p className="mt-4 max-w-md text-sm leading-6 text-porcelain/65">
            Rajat Jewellers — trusted gold and silver craftsmanship since 1987.
          </p>
        </div>
        <div className="flex flex-wrap gap-5">
          {navigationItems.map((item) => (
            <a
              className="focus-ring text-xs font-semibold uppercase tracking-label text-porcelain/65 transition hover:text-champagne"
              href={navigationHrefs[item]}
              key={item}
            >
              {item}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
