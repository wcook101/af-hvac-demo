import type { serviceAreas } from "./site";

export const towns = {
  walnutport: { name: "Walnutport", county: "Northampton County", path: "/hvac-walnutport-pa" },
  slatington: { name: "Slatington", county: "Lehigh County", path: "/hvac-slatington-pa" },
  palmerton: { name: "Palmerton", county: "Carbon County", path: "/hvac-palmerton-pa" },
  northampton: { name: "Northampton", county: "Northampton County", path: "/hvac-northampton-pa" },
  danielsville: { name: "Danielsville", county: "Northampton County", path: "/hvac-danielsville-pa" },
  lehighton: { name: "Lehighton", county: "Carbon County", path: "/hvac-lehighton-pa" },
} as const satisfies Record<string, {
  name: string;
  county: (typeof serviceAreas)[number]["name"];
  path: `/hvac-${string}-pa`;
}>;

export type Town = (typeof towns)[keyof typeof towns];
