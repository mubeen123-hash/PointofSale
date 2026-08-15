import { useMemo, useState } from "react";
import { useCartStore, type CartItem } from "../stores/cartStore";

const catalog: Array<CartItem & { category: string }> = [
  { id: 1, name: "Espresso", price: 3.5, quantity: 1, category: "Hot" },
  { id: 2, name: "Latte", price: 5.2, quantity: 1, category: "Hot" },
  { id: 3, name: "Cappuccino", price: 4.8, quantity: 1, category: "Hot" },
  { id: 4, name: "Croissant", price: 2.9, quantity: 1, category: "Bakery" },
  { id: 5, name: "Sandwich", price: 8.4, quantity: 1, category: "Food" },
  { id: 6, name: "Juice", price: 3.2, quantity: 1, category: "Cold" },
];

const filters = ["All", "Hot", "Cold", "Bakery", "Food"] as const;

type Filter = (typeof filters)[number];

export function ProductGrid() {
  const addItem = useCartStore((state) => state.addItem);
  const [activeFilter, setActiveFilter] = useState<Filter>("All");

  const visibleItems = useMemo(() => {
    if (activeFilter === "All") return catalog;
    return catalog.filter((item) => item.category === activeFilter);
  }, [activeFilter]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-xl font-semibold text-slate-900">
          Product catalog
        </h2>
        <div className="flex flex-wrap gap-2">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`rounded-full px-3 py-1.5 text-sm font-medium transition ${activeFilter === filter ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-600 hover:bg-slate-200"}`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {visibleItems.map((product) => (
          <button
            key={product.id}
            onClick={() => addItem(product)}
            className="rounded-2xl border border-slate-200 bg-white p-3 text-left shadow-sm transition duration-150 hover:-translate-y-0.5 hover:shadow-md"
          >
            <div className="text-xs uppercase tracking-[0.25em] text-slate-400">
              {product.category}
            </div>
            <div className="mt-1 font-semibold text-slate-900">
              {product.name}
            </div>
            <div className="mt-2 text-sm font-medium text-slate-600">
              ${product.price.toFixed(2)}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
