import { useMemo, useState } from "react";
import { NumberContext } from "./NumberContext";

export function NumberProvider({ children }) {
  const [number, setNumber] = useState(0);

  const addNumber = size => {
    setNumber(prev => prev + size);
  };

  const value = useMemo(() => {
    return { number, addNumber };
  }, [number]);
  return <NumberContext.Provider value={value}>{children}</NumberContext.Provider>;
}
