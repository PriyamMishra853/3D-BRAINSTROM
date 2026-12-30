"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import type { SkinKey } from "@/lib/assets";
import { isSkinKey } from "@/data/products";

const STORAGE_KEY = "unskip_skin_type";

interface SkinTypeContextValue {
  skin: SkinKey;
  hasChosen: boolean;
  setSkin: (skin: SkinKey) => void;
}

const SkinTypeContext = createContext<SkinTypeContextValue>({
  skin: "normal",
  hasChosen: false,
  setSkin: () => {},
});

export function SkinTypeProvider({ children }: { children: React.ReactNode }) {
  const [skin, setSkinState] = useState<SkinKey>("normal");
  const [hasChosen, setHasChosen] = useState(false);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved && isSkinKey(saved)) {
        setSkinState(saved);
        setHasChosen(true);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const setSkin = (nextSkin: SkinKey) => {
    setSkinState(nextSkin);
    setHasChosen(true);
    try {
      window.localStorage.setItem(STORAGE_KEY, nextSkin);
    } catch {
      // Ignore storage write errors
    }
  };

  return (
    <SkinTypeContext.Provider value={{ skin, hasChosen, setSkin }}>
      {children}
    </SkinTypeContext.Provider>
  );
}

export function useSkinType() {
  return useContext(SkinTypeContext);
}
