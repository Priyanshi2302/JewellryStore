import { Button } from "./Button";

export function BrandStory() {
  return (
    <section className="bg-ink py-20 text-porcelain sm:py-24" id="bridal">
      <div className="section-shell grid gap-10 lg:grid-cols-[0.95fr_1.05fr] lg:items-center">
        <div className="grid grid-cols-2 gap-4">
          <img
            alt="Jeweler polishing a gold ring at a workbench"
            className="h-full min-h-[420px] w-full object-cover"
            loading="lazy"
            src="https://images.unsplash.com/photo-1523293182086-7651a899d37f?auto=format&fit=crop&w=900&q=85"
          />
          <img
            alt="Gold and silver jewelry details on a silk surface"
            className="mt-12 h-full min-h-[420px] w-full object-cover"
            loading="lazy"
            src="https://images.unsplash.com/photo-1619119069152-a2b331eb392a?auto=format&fit=crop&w=900&q=85"
          />
        </div>
        <div className="lg:pl-12">
          <p className="eyebrow text-champagne">Since 1987</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-6xl">
            Trusted craftsmanship for weddings, festivals, and daily elegance.
          </h2>
          <p className="mt-6 text-base leading-8 text-porcelain/78">
            Rajat Jewellers brings generations of trust to gold and silver jewelry shaped by traditional Indian artistry.
            From bridal sets to refined daily wear, every piece is selected for elegance, comfort, and lasting family value.
          </p>
          <dl className="mt-9 grid gap-5 sm:grid-cols-3">
            {[
              ["1987", "trusted since"],
              ["Gold", "and silver jewelry"],
              ["Daily", "wear to weddings"],
            ].map(([value, label]) => (
              <div className="border-t border-porcelain/20 pt-4" key={label}>
                <dt className="font-display text-4xl font-semibold text-champagne">{value}</dt>
                <dd className="mt-1 text-xs uppercase tracking-label text-porcelain/62">{label}</dd>
              </div>
            ))}
          </dl>
          <Button className="mt-9 border-porcelain/45 bg-porcelain text-ink hover:bg-champagne" variant="secondary">
            Explore Bridal Jewelry
          </Button>
        </div>
      </div>
    </section>
  );
}
