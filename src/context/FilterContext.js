"use client";

import { createContext, useContext, useState } from "react";

const FilterContext = createContext();

export function FilterProvider({ children }) {
  const [platformFilter, setPlatformFilter] = useState("All Platforms");

  return (
    <FilterContext.Provider value={{ platformFilter, setPlatformFilter }}>
      {children}
    </FilterContext.Provider>
  );
}

export function useFilter() {
  return useContext(FilterContext);
}
