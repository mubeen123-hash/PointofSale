import { useCartStore } from "../stores/cartStore";
import { useRegisterStore } from "../stores/registerStore";

export function CartPanel() {
  const items = useCartStore((state) => state.items);
  const subtotal = useCartStore((state) => state.subtotal);
  const tax = useCartStore((state) => state.tax);
  const discount = useCartStore((state) => state.discount);
  const grandTotal = useCartStore((state) => state.grandTotal);
  const updateQty = useCartStore((state) => state.updateQty);
  const removeItem = useCartStore((state) => state.removeItem);
  const applyDiscount = useCartStore((state) => state.applyDiscount);
  const clearCart = useCartStore((state) => state.clearCart);
  const cashier = useRegisterStore((state) => state.cashier);

  return (
    <div className="rounded-[28px] border border-slate-200 bg-slate-900 p-5 text-white shadow-xl">
      <div className="mb-4 flex items-center justify-between">
        <div>
          <h2 className="text-xl font-semibold">Current sale</h2>
          <p className="text-sm text-slate-300">Cashier: {cashier}</p>
        </div>
        <button
          onClick={clearCart}
          className="rounded-lg bg-white/10 px-3 py-2 text-sm"
        >
          Clear
        </button>
      </div>

      <div className="mb-4 rounded-2xl border border-emerald-400/20 bg-emerald-500/10 p-3 text-sm text-emerald-200">
        Ready for payment • {items.length} line item
        {items.length === 1 ? "" : "s"}
      </div>

      <div className="space-y-3">
        {items.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-slate-700 p-4 text-sm text-slate-400">
            Tap a product to start a lively sale.
          </div>
        ) : (
          items.map((item) => (
            <div key={item.id} className="rounded-2xl bg-white/10 p-3">
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-medium">{item.name}</div>
                  <div className="text-sm text-slate-300">
                    ${item.price.toFixed(2)}
                  </div>
                </div>
                <button
                  onClick={() => removeItem(item.id)}
                  className="text-sm text-rose-300"
                >
                  Remove
                </button>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <button
                  onClick={() => updateQty(item.id, item.quantity - 1)}
                  className="rounded-lg bg-white/10 px-2 py-1"
                >
                  −
                </button>
                <span className="min-w-8 text-center">{item.quantity}</span>
                <button
                  onClick={() => updateQty(item.id, item.quantity + 1)}
                  className="rounded-lg bg-white/10 px-2 py-1"
                >
                  +
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      <div className="mt-5 rounded-2xl bg-white/10 p-4 text-sm">
        <div className="mb-2 flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="mb-2 flex justify-between">
          <span>Tax</span>
          <span>${tax.toFixed(2)}</span>
        </div>
        <div className="mb-2 flex justify-between">
          <span>Discount</span>
          <span>${discount.toFixed(2)}</span>
        </div>
        <div className="flex justify-between text-lg font-semibold">
          <span>Total</span>
          <span>${grandTotal.toFixed(2)}</span>
        </div>
      </div>

      <button
        onClick={() => applyDiscount(2)}
        className="mt-4 w-full rounded-2xl bg-emerald-500 px-4 py-3 font-semibold text-white"
      >
        Apply $2 discount
      </button>
    </div>
  );
}
