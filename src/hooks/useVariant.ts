import { createContext, useContext } from "react";
import type { Variant } from "../config/pages";

export const VariantContext = createContext<Variant>("minimal");

/** Which page version is rendering; sections use it to show full-version extras. */
export const useVariant = () => useContext(VariantContext);
