import { TownPage } from "@/components/TownPage";
import { pageMeta } from "@/lib/seo";
import { towns } from "@/lib/towns";

const town = towns.lehighton;
const title = "Heating & Air Conditioning in Lehighton, PA";
const description =
  "Compare heat pump and AC options in Lehighton with A&F HVAC. Schedule heating repairs or plan water heater replacement with your existing utility use in mind.";

export const metadata = pageMeta(title + " | A&F HVAC", description, town.path);

export default function LehightonPage() {
  return (
    <TownPage
      town={town}
      title={title}
      description={description}
      intro="Trying to decide what to replace first in your Lehighton home? A&F services heating and cooling equipment and installs water heaters. We can help you compare the cost of keeping your current setup with the work involved in changing it."
      topics={[
        [
          "/water-heaters",
          "When the hot water runs short",
          "If you’re considering a new water heater, tell us how many people use hot water at the same time and how often you run short. Include the current tank capacity and fuel type if you know them. A narrow cellar staircase or low ceiling can influence which new equipment will fit.",
        ],
        [
          "/heat-pumps",
          "Comparing a heat pump with your present fuel",
          "If you heat with oil or another fuel, bring a year of delivery quantities along with your electric usage. One winter bill can miss big differences between seasons. Ask how a heat pump would cover cooling, when a backup source might run and which parts of the existing system you could keep.",
        ],
        [
          "/air-conditioning",
          "When central air is the immediate problem",
          "An AC failure can force a decision before you’re ready to change the heating system. Ask for the repair option first, then compare a cooling-only replacement with a heat pump that could also heat your home. Tell us about rooms that were uncomfortable even when the AC worked.",
        ],
      ]}
      resource={[
        "Lehighton Borough operates its own Light & Power department. Check the provider on your electric bill, especially if you have a Lehighton mailing address outside the borough. Use that provider’s rate when comparing operating costs.",
        "https://www.lehightonborough.org/light-power",
        "Lehighton Light & Power",
      ]}
      request="Tell us what needs attention first, the fuel you use and whether you want to compare repair and installation costs."
    />
  );
}
