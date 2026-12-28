import Link from "next/link";
import { RepairService } from "@/components/RepairService";
import { pageMeta } from "@/lib/seo";

const path = "/air-conditioning";
const heading = "AC Repair & Installation in Walnutport, PA";
const description =
  "AC running but blowing warm air? A&F HVAC repairs all major brands and installs central air and ductless systems in Walnutport and the Lehigh Valley. Call 610-704-4419.";

export const metadata = pageMeta(heading + " | A&F HVAC", description, path);

export default function AirConditioningPage() {
  return (
    <RepairService
      path={path}
      heading={heading}
      description={description}
      intro="When the air conditioner runs all afternoon and the house keeps getting warmer, call A&F HVAC for AC repair. We also handle seasonal maintenance, central air installation and ductless cooling."
      question="What changed with your air conditioning?"
      symptoms={[
        ["Warm air at the vents", "Is the air moving as strongly as usual? Tell us whether it starts out cold and warms up later, or stays warm from the moment the AC starts."],
        ["Weak airflow upstairs", "Compare the rooms that stay comfortable with the ones that don’t. Mention a recent addition, finished attic or room that has always been hard to cool."],
        ["Cooling cuts out", "Note the time of day and the temperature on the thermostat when cooling stops. Tell us if the fan keeps running or the whole system goes quiet."],
      ]}
      request="Tell us your town, whether you have central air or a ductless unit, and which rooms need cooling. For a new installation, include the number of floors and whether you have air ducts."
    >
      <div>
        <h2>Is it time for an AC tune-up?</h2>
        <p>
          If the system still cools the house evenly, ask about a maintenance visit before summer.
          If it already struggles to hold temperature or you see water near the indoor unit, mention
          that when booking so we can plan for a repair.
        </p>
      </div>
      <div>
        <h2>Replacing central air</h2>
        <p>
          The outdoor unit is only one part of the installation. Ask which indoor coil, blower and
          controls would work with the new equipment. If your <Link href="/heating">furnace</Link> is
          also due for replacement, compare the cost of doing both jobs with a
          {" "}<Link href="/heat-pumps">heat pump</Link> that can cool and heat.
        </p>
      </div>
      <div>
        <h2>Cooling a home without ducts</h2>
        <p>
          A <Link href="/ductless-mini-splits">mini-split</Link> can serve one bedroom or an addition.
          For several rooms, we can compare indoor unit locations and separate controls.
          Ask about <Link href="/financing">financing</Link> for qualifying major installations.
        </p>
      </div>
    </RepairService>
  );
}
