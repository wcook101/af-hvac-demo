import { TownPage } from "@/components/TownPage";
import { pageMeta } from "@/lib/seo";
import { towns } from "@/lib/towns";

const town = towns.danielsville;
const title = "Heat Pumps & HVAC Service in Danielsville, PA";
const description =
  "A&F HVAC serves Danielsville in Lehigh Township with heat pump repair, heating and AC service, and ductless options for additions and finished rooms.";

export const metadata = pageMeta(title + " | A&F HVAC", description, town.path);

export default function DanielsvillePage() {
  return (
    <TownPage
      town={town}
      title={title}
      description={description}
      intro="If your heat pump struggles on cold mornings in Danielsville, tell us what happens when the thermostat calls for heat. We service existing systems and help plan heating and cooling for homes in Lehigh Township."
      topics={[
        [
          "/heat-pumps",
          "When auxiliary heat shows up more often",
          "Does the message appear briefly after a thermostat change or stay on for hours while the house loses heat? Note the outdoor conditions, your usual setting and the actual room temperature. Mention any recent thermostat replacement. Those details give us a starting point for checking the heat pump and its controls.",
        ],
        [
          "/ductless-mini-splits",
          "Bringing a finished space into daily use",
          "A room over a garage may need heat before the rest of the house in the morning and cooling long after the sun moves away. If you’re finishing that space, ask us to compare extending the existing system with a separate ductless unit. Bring room dimensions and tell us when the space will be occupied.",
        ],
        [
          "/heating",
          "Keeping a second heat source",
          "If you use a separate heating system as backup, tell us what turns it on and whether it has its own thermostat. When planning a replacement we can talk through which equipment you want to keep and how you’d like to switch between systems.",
        ],
      ]}
      resource={[
        "For a property off Blue Mountain Drive or Mountain View Drive, include the nearest crossroad and any shared-driveway directions. Danielsville is in Lehigh Township, Northampton County. The township lists its zoning contacts here.",
        "https://lehightownship.com/administration.html",
        "Lehigh Township contacts",
      ]}
      request="Tell us which system heats your home, whether you have backup heat and what the thermostat displays."
    />
  );
}
