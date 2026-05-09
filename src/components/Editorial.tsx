export function Editorial() {
  return (
    <section className="bg-pearl py-20 sm:py-24" id="journal">
      <div className="section-shell grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:items-end">
        <div>
          <p className="eyebrow">Journal</p>
          <h2 className="mt-4 font-display text-4xl font-semibold leading-tight sm:text-6xl">
            Jewelry care, styling, and wedding inspiration.
          </h2>
        </div>
        <article className="grid gap-5 bg-porcelain p-5 shadow-soft sm:grid-cols-[0.9fr_1.1fr]">
          <img
            alt="Gold jewelry arranged on a neutral editorial surface"
            className="h-full min-h-72 w-full object-cover"
            loading="lazy"
            src="https://images.unsplash.com/photo-1573408301185-9146fe634ad0?auto=format&fit=crop&w=900&q=85"
          />
          <div className="flex flex-col justify-center p-2 sm:p-5">
            <p className="text-xs font-semibold uppercase tracking-label text-gold">Styling guide</p>
            <h3 className="mt-3 font-display text-3xl font-semibold text-ink">Gold and silver for daily wear</h3>
            <p className="mt-4 text-sm leading-7 text-cocoa">
              Pair minimal chains, bracelets, and earrings with office looks, then layer heritage pieces for festivals,
              family gatherings, and wedding celebrations.
            </p>
            <a className="focus-ring mt-6 text-sm font-semibold uppercase tracking-label text-garnet hover:text-ink" href="#newsletter">
              Read the note
            </a>
          </div>
        </article>
      </div>
    </section>
  );
}
