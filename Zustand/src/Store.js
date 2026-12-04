import { create } from "zustand";
import { persist } from "zustand/middleware";
import { devtools } from "zustand/middleware";
const store = (set, get) => ({
  count: 1,
  name: "manshu jaiswal",
  increaseCount: () => {
    set((state) => ({ count: state.count + 1 }));
  },
  capitalizeName: () => {
    const { name } = get();
    set({ name: name.charAt(0).toUpperCase() + name.slice(1) });
  },
});
const useMyStore = create(
  devtools(
    persist(store, {
      name: "my-store",
    }),
  ),
);

export default useMyStore;
