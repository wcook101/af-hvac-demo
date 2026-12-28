import { TownPage } from "@/components/TownPage";
import { pageMeta } from "@/lib/seo";
import { towns } from "@/lib/towns";

const town = towns.palmerton;
const title = "HVAC & Refrigeration Service in Palmerton, PA";
const description =
  "A&F HVAC helps Palmerton businesses with refrigeration and storefront comfort, and serves homeowners with heating repairs and air conditioning installation.";

export const metadata = pageMeta(title + " | A&F HVAC", description, town.path);

export default function PalmertonPage() {
  return (
    <TownPage
      town={town}
      title={title}
      description={description}
      intro="Running a shop on Delaware Avenue or arranging service at home in Palmerton? A&F repairs refrigeration equipment, heating systems and air conditioners throughout this part of Carbon County."
      topics={[
        [
          "/refrigeration",
          "When a cooler won’t hold its usual temperature",
          "Tell us which cabinet or cooler is affected, what its display reads and when you first noticed the change. If there are several units, check whether they’re all affected. A model number and a description of where the equipment sits help us plan access before we arrive.",
        ],
        [
          "/air-conditioning",
          "A hot storefront and a cold back room",
          "A front door that opens all day, display lighting and a busy counter can make the sales floor feel quite different from the stockroom. If the AC struggles during business hours, note when the temperature rises and where the thermostat is. We can check the system and discuss whether the spaces need separate controls.",
        ],
        [
          "/heating",
          "Heating service for your home",
          "If the heating system seems to run constantly, include the indoor temperature and whether it falls behind only on colder days. We service all major brands and can help you weigh another repair against replacement when breakdowns recur.",
        ],
      ]}
      resource={[
        "For a Delaware Avenue business, specify the storefront, the service entrance and any delivery hours that affect access. If new equipment would change the building exterior, the borough publishes zoning maps and contact details.",
        "https://www.palmertonborough.com/zoning/",
        "Palmerton Borough zoning maps",
      ]}
      request="For business calls, include the equipment type, opening hours and the best person to meet us on site."
    />
  );
}
