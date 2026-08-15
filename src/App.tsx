import { DashboardHeader } from "./components/DashboardHeader";
import { SummaryCards } from "./components/SummaryCards";
import { ProductGrid } from "./components/ProductGrid";
import { CartPanel } from "./components/CartPanel";
import { PaymentPanel } from "./components/PaymentPanel";
import { RecentOrders } from "./components/RecentOrders";

function App() {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_#f8fafc,_#e2e8f0)] p-4 text-slate-800">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 xl:flex-row">
        <div className="flex-1 rounded-[28px] border border-slate-200 bg-white/80 p-4 shadow-xl backdrop-blur sm:p-6">
          <DashboardHeader />
          <SummaryCards />
          <ProductGrid />
          <PaymentPanel />
          <RecentOrders />
        </div>

        <div className="w-full xl:w-[430px]">
          <CartPanel />
        </div>
      </div>
    </div>
  );
}

export default App;
