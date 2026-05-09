import { testimonials } from "../utils/storeData";

export function Testimonials() {
  return (
    <section className="bg-mint/55 py-16">
      <div className="section-shell grid gap-5 md:grid-cols-2">
        {testimonials.map((testimonial) => (
          <figure className="border border-sage/25 bg-porcelain p-7" key={testimonial.author}>
            <blockquote className="font-display text-3xl font-semibold leading-tight text-ink">
              “{testimonial.quote}”
            </blockquote>
            <figcaption className="mt-5 text-xs font-semibold uppercase tracking-label text-cocoa">
              {testimonial.author}
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
