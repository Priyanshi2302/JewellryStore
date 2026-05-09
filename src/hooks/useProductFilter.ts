import { useMemo, useState } from "react";
import { productCategories, products } from "../utils/storeData";

export type ProductCategory = (typeof productCategories)[number];

export function useProductFilter() {
  const [activeCategory, setActiveCategory] = useState<ProductCategory>("All");

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") {
      return products;
    }

    return products.filter((product) => product.category === activeCategory);
  }, [activeCategory]);

  return {
    activeCategory,
    filteredProducts,
    setActiveCategory,
  };
}
