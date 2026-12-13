import { useContext } from "react";
import EduNovaContext from "../context/EduNovaContext";

export default function useEduNova() {
  const context = useContext(EduNovaContext);
  if (!context) {
    throw new Error("useEduNova must be used inside EduNovaProvider.");
  }
  return context;
}
