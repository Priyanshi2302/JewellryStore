import { collections } from "../utils/storeData";
import { SectionHeading } from "./SectionHeading";

export function Collections() {
  return (
    <section className="bg-pearl py-20 sm:py-24" id="collections">
      <div className="section-shell">
        <SectionHeading
          description="A jewelry wardrobe for weddings, festivals, office wear, and everyday elegance in gold and silver."
          eyebrow="Curated collections"
          title="Crafted for every Indian celebration"
        />
        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {collections.map((collection, index) => (
            <article
              className={`group relative min-h-[420px] overflow-hidden bg-ink ${index === 1 ? "md:mt-12" : ""}`}
              key={collection.title}
            >
              <img
                alt=""
                className="absolute inset-0 h-full w-full object-cover transition duration-700 group-hover:scale-105"
                loading="lazy"
                src={collection.image}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/10 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-6 text-porcelain">
                <h3 className="font-display text-3xl font-semibold">{collection.title}</h3>
                <p className="mt-3 text-sm leading-6 text-porcelain/78">{collection.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
