import Link from "next/link";
import { RepairService } from "@/components/RepairService";
import { pageMeta } from "@/lib/seo";

const path = "/refrigeration";
const heading = "Refrigeration Repair & Installation in Walnutport, PA";
const description =
  "Cooler losing temperature? Call A&F HVAC at 610-704-4419 for refrigeration repair, maintenance and installation in Lehigh, Northampton and Carbon counties.";

export const metadata = pageMeta(heading + " | A&F HVAC", description, path);

export default function RefrigerationPage() {
  return (
    <RepairService
      path={path}
      heading={heading}
      description={description}
      intro="If a cooler or refrigerated cabinet stops holding temperature, call A&F HVAC with the current reading and equipment type. We service all major brands and can confirm coverage for your specific unit before you book."
      question="What is the equipment doing?"
      symptoms={[
        ["Temperature keeps climbing", "Tell us the usual setting, the current display reading and when it began to change. If you have several units, identify which ones are affected."],
        ["A problem that comes and goes", "Note whether the temperature rises after deliveries, during busy periods or overnight. A photo of a displayed alarm can help if it clears before the visit."],
        ["Frost, water or unusual noise", "Describe where you first noticed it and whether the unit still cycles off. Include any recent repair or change in equipment location."],
      ]}
      request="Include the service address, equipment type, make and model if known. For a business, include opening hours, delivery restrictions and a contact who can give us access."
    >
      <div>
        <h2>Which unit needs service?</h2>
        <p>
          If a store has several similar cabinets, use the same name or number your staff uses.
          An equipment list with the location and last service date for each unit makes it easier to
          separate a recurring repair from a new problem.
        </p>
      </div>
      <div>
        <h2>Scheduling maintenance around business hours</h2>
        <p>
          Tell us when the equipment is busiest and when staff can make it accessible.
          If you’ve noticed a change in how long it takes to cool after restocking, bring that up
          even if the display is back to normal by the time you call.
        </p>
      </div>
      <div>
        <h2>Installing replacement equipment</h2>
        <p>
          Before ordering a replacement, compare the unit dimensions with the doorway, delivery path
          and final position. We can discuss connections, clearance and timing. If the room itself
          also gets too warm, tell us whether you need <Link href="/air-conditioning">air conditioning service</Link> as well.
        </p>
      </div>
    </RepairService>
  );
}
