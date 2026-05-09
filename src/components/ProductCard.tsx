import type { Product } from "../utils/storeData";
import { Button } from "./Button";

type ProductCardProps = {
  product: Product;
};

export function ProductCard({ product }: ProductCardProps) {
  return (
    <article className="group bg-porcelain">
      <div className="aspect-[4/5] overflow-hidden bg-linen">
        <img
          alt={`${product.name} jewelry product`}
          className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
          loading="lazy"
          src={product.image}
        />
      </div>
      <div className="flex items-start justify-between gap-4 border-x border-b border-linen p-5">
        <div>
          <p className="text-xs font-semibold uppercase tracking-label text-taupe">{product.category}</p>
          <h3 className="mt-2 font-display text-2xl font-semibold text-ink">{product.name}</h3>
          <p className="mt-1 text-sm text-cocoa">{product.price}</p>
        </div>
        <Button aria-label={`Add ${product.name} to bag`} className="h-11 min-h-11 px-4" variant="ghost">
          Add
        </Button>
      </div>
    </article>
  );
}
