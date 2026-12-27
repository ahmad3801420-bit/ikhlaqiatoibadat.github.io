import { create } from "zustand";
import { starsForScore } from "./learning";
import { persist } from "zustand/middleware";

export type Lang = "en" | "ur";

type BookState = {
  lang: Lang;
  page: number;
  zoom: number;
  scores: Record<string, { stars: number; correct: number; total: number }>;
  setLang: (l: Lang) => void;
  setPage: (p: number) => void;
  setZoom: (z: number) => void;
  saveScore: (id: string, correct: number, total: number) => void;
};

export const useBook = create<BookState>()(
  persist(
    (set) => ({
      lang: "en",
      page: 0,
      zoom: 1,
      scores: {},
      setLang: (lang) => set({ lang }),
      setPage: (page) => set({ page }),
      setZoom: (zoom) => set({ zoom: Math.min(1.6, Math.max(0.6, zoom)) }),
      saveScore: (id, correct, total) =>
        set((s) => {
          const stars = starsForScore(correct, total);
          const prev = s.scores[id];
          if (prev && prev.stars >= stars) return s;
          return { scores: { ...s.scores, [id]: { stars, correct, total } } };
        }),
    }),
    { name: "ikhlaqiat-o-ibadat" },
  ),
);
