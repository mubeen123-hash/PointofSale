import { useRegisterStore } from "../stores/registerStore";

export function DashboardHeader() {
  const cashier = useRegisterStore((state) => state.cashier);
  const setCashier = useRegisterStore((state) => state.setCashier);
  const openShift = useRegisterStore((state) => state.openShift);
  const shiftOpen = useRegisterStore((state) => state.shiftOpen);
  const openingFloat = useRegisterStore((state) => state.openingFloat);

  return (
    <div className="mb-6 rounded-[24px] border border-slate-200 bg-slate-50 p-4 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">
            Next-Gen POS
          </p>
          <h1 className="text-2xl font-bold text-slate-900">
            Smart cashier dashboard
          </h1>
        </div>
        <div className="rounded-2xl bg-slate-900 px-4 py-3 text-sm text-white">
          <div>
            Cashier:
            <input
              value={cashier}
              onChange={(e) => setCashier(e.target.value)}
              className="ml-2 rounded bg-white/10 px-2 py-1 outline-none"
            />
          </div>
          <div className="mt-2">Shift {shiftOpen ? "Open" : "Closed"}</div>
        </div>
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          onClick={() => openShift(100)}
          className="rounded-2xl bg-slate-900 px-4 py-2 font-semibold text-white"
        >
          Open shift • $100 float
        </button>
        <div className="rounded-2xl bg-amber-100 px-4 py-2 text-sm font-medium text-amber-700">
          Opening float: ${openingFloat.toFixed(2)}
        </div>
      </div>
    </div>
  );
}
