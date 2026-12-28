import { TownPage } from "@/components/TownPage";
import { pageMeta } from "@/lib/seo";
import { towns } from "@/lib/towns";

const town = towns.slatington;
const title = "Heating, AC & Ductless Service in Slatington, PA";
const description =
  "A&F HVAC serves Slatington from across the Lehigh River in Walnutport. Ask about upstairs cooling, ductless mini-splits, heating repairs and AC service.";

export const metadata = pageMeta(title + " | A&F HVAC", description, town.path);

export default function SlatingtonPage() {
  return (
    <TownPage
      town={town}
      title={title}
      description={description}
      intro="Just across the Lehigh River from our Walnutport shop, Slatington homeowners can call A&F for heating repairs, central air service or help cooling rooms that existing ductwork doesn’t reach."
      topics={[
        [
          "/ductless-mini-splits",
          "Cooling an upstairs bedroom without opening walls",
          "If your home has radiators and no air ducts, a wall-mounted mini-split can cool a bedroom while you keep the heating system you like. A hallway unit may leave a bedroom warm when the door is closed. Tell us which rooms you use at night so we can discuss where each indoor unit would go.",
        ],
        [
          "/air-conditioning",
          "When central air already reaches upstairs",
          "Before adding another system, compare airflow at the upstairs registers with the rooms below. Did the difference start after an attic conversion, or did a previously comfortable room suddenly get warm? That history helps us decide whether to start with an AC repair or look at how air reaches the room.",
        ],
        [
          "/heating",
          "Keeping the original heat in use",
          "If you plan to keep your heating equipment through a cooling upgrade, tell us about any cold rooms or controls that have been unreliable. We can discuss heating service separately so you can decide which work to schedule first.",
        ],
      ]}
      resource={[
        "If your property along Main Street has a shared alley or a narrow side yard, note where an outdoor unit could fit and how a technician would reach it. Check placement questions with the borough before selecting a location.",
        "https://www.slatington.org/1209/Zoning",
        "Slatington zoning office",
      ]}
      request="Include the number of rooms, whether you have ducts and which floors need heating or cooling."
    />
  );
}
