import { create } from 'zustand';
import type { Earthquake } from '../types/Earthquake'; // ✅ type only

interface EarthquakeState {
  selected: Earthquake | null;
  setSelected: (eq: Earthquake | null) => void;
}

export const useEarthquakeStore = create<EarthquakeState>((set) => ({
  selected: null,
  setSelected: (eq) => set({ selected: eq }),
}));
