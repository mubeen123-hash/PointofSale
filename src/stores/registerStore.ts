import { create } from "zustand";
import { persist } from "zustand/middleware";

interface RegisterState {
  cashier: string;
  shiftOpen: boolean;
  openingFloat: number;
  cashIn: number;
  cashOut: number;
  setCashier: (value: string) => void;
  openShift: (openingFloat: number) => void;
  recordCashIn: (amount: number) => void;
  recordCashOut: (amount: number) => void;
  closeShift: () => void;
}

export const useRegisterStore = create<RegisterState>()(
  persist(
    (set) => ({
      cashier: "Alex",
      shiftOpen: false,
      openingFloat: 0,
      cashIn: 0,
      cashOut: 0,
      setCashier: (cashier) => set({ cashier }),
      openShift: (openingFloat) => set({ shiftOpen: true, openingFloat }),
      recordCashIn: (amount) =>
        set((state) => ({ cashIn: state.cashIn + amount })),
      recordCashOut: (amount) =>
        set((state) => ({ cashOut: state.cashOut + amount })),
      closeShift: () =>
        set({ shiftOpen: false, openingFloat: 0, cashIn: 0, cashOut: 0 }),
    }),
    { name: "pos-register-storage" },
  ),
);
