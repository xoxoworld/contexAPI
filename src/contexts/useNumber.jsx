import { useContext } from "react";
import { NumberContext } from "./NumberContext";

export function useNumber() {
  const ctx = useContext(NumberContext);
  if (!ctx) {
    throw new Error("useNumber훅은 NumberProvider내부에서만 사용 가능");
  }
  return ctx;
}
