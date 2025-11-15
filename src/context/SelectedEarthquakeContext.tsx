import React, { createContext, useState, ReactNode } from 'react';
import type { Earthquake } from '../types/Earthquake'; 

interface ContextProps {
  selected: Earthquake | null;
  setSelected: (eq: Earthquake | null) => void;
}

export const SelectedEarthquakeContext = createContext<ContextProps>({
  selected: null,
  setSelected: () => {},
});

export const SelectedEarthquakeProvider = ({ children }: { children: ReactNode }) => {
  const [selected, setSelected] = useState<Earthquake | null>(null);

  return (
    <SelectedEarthquakeContext.Provider value={{ selected, setSelected }}>
      {children}
    </SelectedEarthquakeContext.Provider>
  );
};
