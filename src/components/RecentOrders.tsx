const recentSales = [
  { id: "#1042", customer: "Ava", total: 24.5, status: "Paid" },
  { id: "#1043", customer: "Noah", total: 16.2, status: "Pending" },
  { id: "#1044", customer: "Mia", total: 31.0, status: "Paid" },
];

export function RecentOrders() {
  return (
    <div className="mt-6 rounded-[24px] border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-900">Recent orders</h2>
        <span className="text-sm text-slate-500">Live feed</span>
      </div>
      <div className="mt-3 space-y-2">
        {recentSales.map((sale) => (
          <div
            key={sale.id}
            className="flex items-center justify-between rounded-2xl bg-slate-50 px-3 py-2 text-sm"
          >
            <div>
              <div className="font-medium text-slate-900">{sale.id}</div>
              <div className="text-slate-500">{sale.customer}</div>
            </div>
            <div className="text-right">
              <div className="font-semibold text-slate-900">
                ${sale.total.toFixed(2)}
              </div>
              <div
                className={
                  sale.status === "Paid" ? "text-emerald-600" : "text-amber-600"
                }
              >
                {sale.status}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
