import { crops, pilotKebeles } from "../data";
import type { PlotUnit } from "../engine";

/** What the New test form holds while the clerk types. */
export interface FormState {
  farmer: string;
  phone: string;
  kebele: string;
  crop: string;
  size: string;
  unit: PlotUnit;
  ph: string;
}

export const emptyForm = (): FormState => ({
  farmer: "",
  phone: "",
  kebele: pilotKebeles[0] ?? "",
  crop: crops[0]?.id ?? "",
  size: "1",
  unit: "timad",
  ph: "",
});

/** Read a number typed by the clerk. Accepts a comma as the decimal mark. Empty is NaN. */
export const num = (s: string) => (s.trim() === "" ? NaN : Number(s.replace(",", ".")));
