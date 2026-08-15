import { useState } from "react";
import { useCartStore } from "../stores/cartStore";

export function PaymentPanel() {
  const items = useCartStore((state) => state.items);
  const grandTotal = useCartStore((state) => state.grandTotal);
  const clearCart = useCartStore((state) => state.clearCart);
  const [selectedMethod, setSelectedMethod] = useState<string | null>(null);
  const [message, setMessage] = useState(
    "Select a shortcut to complete the sale.",
  );

  const handlePayment = (method: string) => {
    if (items.length === 0) {
      setSelectedMethod(null);
      setMessage("Add items to the cart before choosing a payment method.");
      return;
    }

    const amount = grandTotal;
    clearCart();
    setSelectedMethod(method);
    setMessage(`${method} payment completed for $${amount.toFixed(2)}.`);
  };

  return (
    <div className="mt-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <h3 className="text-sm font-semibold uppercase tracking-[0.25em] text-slate-500">
        Payment shortcuts
      </h3>
      <div className="mt-3 grid gap-2 sm:grid-cols-2">
        {[
          { label: "Cash", tone: "bg-emerald-500" },
          { label: "Card", tone: "bg-sky-500" },
          { label: "QR", tone: "bg-violet-500" },
          { label: "Gift card", tone: "bg-amber-500" },
        ].map((option) => (
          <button
            key={option.label}
            onClick={() => handlePayment(option.label)}
            disabled={items.length === 0}
            className={`rounded-2xl px-3 py-2 font-semibold text-white transition ${option.tone} ${items.length === 0 ? "cursor-not-allowed opacity-60" : "hover:scale-[1.01]"}`}
          >
            {option.label}
          </button>
        ))}
      </div>

      <div className="mt-3 rounded-2xl bg-slate-900 p-3 text-sm text-white">
        Amount due: ${grandTotal.toFixed(2)}
      </div>

      <div className="mt-3 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700">
        <div className="font-medium text-slate-900">
          {selectedMethod ? `${selectedMethod} selected` : "Awaiting payment"}
        </div>
        <div className="mt-1">{message}</div>
      </div>
    </div>
  );
}
