"use client";

import { useEffect, useState } from "react";
import { LOADED_EVENT } from "./rings";

// Blir «true» når åpningsanimasjonen er ferdig, så ting øverst på siden kan starte
export function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if ((window as unknown as { __sitkaLoaded?: boolean }).__sitkaLoaded) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setLoaded(true);
      return;
    }
    const on = () => setLoaded(true);
    window.addEventListener(LOADED_EVENT, on);
    return () => window.removeEventListener(LOADED_EVENT, on);
  }, []);
  return loaded;
}
