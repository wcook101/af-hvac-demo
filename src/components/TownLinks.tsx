import Link from "next/link";
import { towns, type Town } from "@/lib/towns";

export function TownLinks({ county }: { county?: Town["county"] }) {
  return (
    <nav aria-label={county ? `HVAC service in ${county}` : "HVAC service by town"} className="mt-6 flex flex-wrap gap-3">
      {Object.values(towns).filter((town) => !county || town.county === county).map((town) => (
        <Link key={town.path} href={town.path} className="btn-ghost min-h-11 px-5 py-2">
          {town.name} HVAC <span aria-hidden="true" className="ml-2 text-copper">→</span>
        </Link>
      ))}
    </nav>
  );
}
