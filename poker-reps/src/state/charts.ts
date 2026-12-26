import './install-storage';

import { create } from 'zustand';
import { persist } from 'zustand/middleware';

import { spotKey } from '@/poker/charts';
import { buildLibrary } from '@/poker/library';
import type { Spot } from '@/poker/spots';

/** A chart made in the editor. Study and Trainer only use it once it's finished. */
type SavedChart = { spot: Spot; isFinished: boolean };

type ChartStore = {
  saved: Record<string, SavedChart>;
  save: (spot: Spot) => void;
  setFinished: (spot: Spot, isFinished: boolean) => void;
};

/** Your own charts. `persist` writes them to the phone on every change and loads them at startup. */
export const useCharts = create<ChartStore>()(
  persist(
    (set) => ({
      saved: {},
      save: (spot) =>
        set(({ saved }) => ({
          saved: {
            ...saved,
            [spotKey(spot)]: { spot, isFinished: saved[spotKey(spot)]?.isFinished ?? false },
          },
        })),
      setFinished: (spot, isFinished) =>
        set(({ saved }) => ({ saved: { ...saved, [spotKey(spot)]: { spot, isFinished } } })),
    }),
    { name: 'charts', version: 1 }
  )
);

/** Every spot to study: the shipped ones plus your finished charts. */
export function useSpots(): Spot[] {
  const saved = useCharts((store) => store.saved);
  return buildLibrary(
    Object.values(saved)
      .filter(({ isFinished }) => isFinished)
      .map(({ spot }) => spot)
  );
}
