import { useMemo } from "react";
import { useCartStore } from "../stores/cartStore";
import { useRegisterStore } from "../stores/registerStore";

export function SummaryCards() {
  const items = useCartStore((state) => state.items);
  const grandTotal = useCartStore((state) => state.grandTotal);
  const shiftOpen = useRegisterStore((state) => state.shiftOpen);

  const cards = useMemo(
    () => [
      {
        label: "Items in cart",
        value: items.reduce((sum, item) => sum + item.quantity, 0),
        tone: "bg-slate-900 text-white",
      },
      {
        label: "Open shift",
        value: shiftOpen ? "Live" : "Closed",
        tone: shiftOpen
          ? "bg-emerald-500 text-white"
          : "bg-amber-500 text-white",
      },
      {
        label: "Today sales",
        value: `$${grandTotal.toFixed(2)}`,
        tone: "bg-violet-500 text-white",
      },
    ],
    [grandTotal, items, shiftOpen],
  );

  return (
    <div className="mb-6 grid gap-3 md:grid-cols-3">
      {cards.map((card) => (
        <div
          key={card.label}
          className={`rounded-2xl p-4 shadow-sm ${card.tone}`}
        >
          <div className="text-sm opacity-80">{card.label}</div>
          <div className="mt-2 text-2xl font-semibold">{card.value}</div>
        </div>
      ))}
    </div>
  );
}
