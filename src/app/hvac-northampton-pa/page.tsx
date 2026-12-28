import { TownPage } from "@/components/TownPage";
import { pageMeta } from "@/lib/seo";
import { towns } from "@/lib/towns";

const town = towns.northampton;
const title = "HVAC Repair & Installation in Northampton, PA";
const description =
  "Schedule AC and heating service in Northampton Borough. A&F helps compare central air replacement, outdoor equipment placement and options for multiple rooms.";

export const metadata = pageMeta(title + " | A&F HVAC", description, town.path);

export default function NorthamptonPage() {
  return (
    <TownPage
      town={town}
      title={title}
      description={description}
      intro="Replacing an air conditioner in Northampton Borough? A&F can help you decide whether to repair the existing equipment, replace it in the same spot or plan a different layout for a tight yard."
      topics={[
        [
          "/air-conditioning",
          "Keep the current AC or replace it?",
          "If a repair has been recommended, bring the written diagnosis and any recent service records. Tell us whether the existing system kept the house comfortable before it broke down. That helps separate the immediate repair cost from issues a new unit alone may leave unresolved.",
        ],
        [
          "/side-discharge-heating-and-cooling",
          "Planning around a walkway or property line",
          "For a narrow space between buildings, a photo showing the wall, nearby windows, fences and walkway is more useful than a close-up of the old condenser. Ask whether a side-discharge system would suit the space. We’ll consider the direction of airflow, required clearances and room for future service.",
        ],
        [
          "/heating",
          "Coordinating heat and AC work",
          "If the furnace and central air share a blower, let us know the age of both pieces of equipment. A cooling estimate should account for the indoor coil and controls, especially if you expect to replace the furnace soon. Ask which work can be done in stages.",
        ],
      ]}
      resource={[
        "Northampton Borough and Northampton County cover different areas. For a borough property, review the building department’s mechanical permit instructions before finalizing an installation date. Include your municipality if your mailing address is outside the borough.",
        "https://northamptonborough.org/forms",
        "Northampton building and zoning forms",
      ]}
      request="Send the property address, your main repair concern and any restrictions on access to the outdoor equipment."
    />
  );
}
