import { useProductFilter } from "../hooks/useProductFilter";
import { productCategories } from "../utils/storeData";
import { ProductCard } from "./ProductCard";
import { SectionHeading } from "./SectionHeading";

export function Products() {
  const { activeCategory, filteredProducts, setActiveCategory } = useProductFilter();

  return (
    <section className="bg-porcelain py-20 sm:py-24" id="daily-wear">
      <div className="section-shell">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            description="Signature gold and silver pieces for office wear, daily rituals, festive styling, and weddings."
            eyebrow="Signature pieces"
            title="Jewelry for every occasion"
          />
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter products by category">
            {productCategories.map((category) => (
              <button
                aria-selected={activeCategory === category}
                className={`focus-ring border px-4 py-2 text-xs font-semibold uppercase tracking-label transition ${
                  activeCategory === category
                    ? "border-ink bg-ink text-porcelain"
                    : "border-linen bg-pearl text-cocoa hover:border-gold hover:text-ink"
                }`}
                key={category}
                onClick={() => setActiveCategory(category)}
                role="tab"
                type="button"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </section>
  );
}
