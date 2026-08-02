import { create } from "zustand";
import { persist } from "zustand/middleware";

interface ThemeState {
  mode: "light" | "dark";
  toggleTheme: () => void;
}

export const useThemeStore = create<ThemeState>()(
  persist(
    (set) => ({
      mode: "light",

      toggleTheme: () => {
        document.body.classList.add("theme-switching");

        set((state) => ({
          mode: state.mode === "light" ? "dark" : "light",
        }));

        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            document.body.classList.remove("theme-switching");
          });
        });
      },
    }),
    {
      name: "theme-storage",
    },
  ),
);