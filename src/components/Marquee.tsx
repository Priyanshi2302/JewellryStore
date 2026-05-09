const labels = ["Established 1987", "Gold & Silver", "Indian Craftsmanship", "Wedding & Daily Wear"];

export function Marquee() {
  return (
    <section className="border-y border-gold/25 bg-porcelain py-4" aria-label="Brand commitments">
      <div className="section-shell grid gap-3 text-center sm:grid-cols-2 lg:grid-cols-4">
        {labels.map((label) => (
          <p className="text-xs font-semibold uppercase tracking-label text-cocoa" key={label}>
            {label}
          </p>
        ))}
      </div>
    </section>
  );
}
