import Link from "next/link";
import { RepairService } from "@/components/RepairService";
import { pageMeta } from "@/lib/seo";

const path = "/heating";
const heading = "Heating Repair & Installation in Walnutport, PA";
const description =
  "No heat, short furnace cycles or cold rooms? Call A&F HVAC at 610-704-4419 for heating repair, maintenance and replacement in Walnutport and the Lehigh Valley.";

export const metadata = pageMeta(heading + " | A&F HVAC", description, path);

export default function HeatingPage() {
  return (
    <RepairService
      path={path}
      heading={heading}
      description={description}
      intro="If the furnace starts and stops or your heat pump can’t keep up, call A&F HVAC. We repair and maintain heating systems from all major brands and help you compare replacement options."
      question="What happens when you turn up the heat?"
      symptoms={[
        ["No heat anywhere", "Tell us whether the thermostat responds, whether you hear the equipment start and when the house last reached the temperature you set."],
        ["The furnace shuts off early", "Does the blower keep running after the warm air stops? An estimate of how long each cycle lasts helps us understand a problem that comes and goes."],
        ["One floor stays cold", "Let us know which rooms are affected and whether they share a thermostat. A single cold zone can call for different work than a whole house losing heat."],
      ]}
      request="Include your town, the type of heating equipment and any message on the thermostat. If you’re comparing estimates, tell us what the last technician recommended."
    >
      <div>
        <h2>Furnace repair or replacement?</h2>
        <p>
          A furnace that worked well until yesterday presents a different choice from one that has
          needed several repairs this winter. Ask us to compare the current repair with installation
          costs and explain which controls, ductwork and cooling components you could keep.
        </p>
      </div>
      <div>
        <h2>When the heat pump falls behind</h2>
        <p>
          Tell us when auxiliary heat appears and whether the house gets back to the set temperature.
          If you use another heat source too, describe how you switch between them.
          Our <Link href="/heat-pumps">heat pump service page</Link> covers systems that heat and cool.
        </p>
      </div>
      <div>
        <h2>Planning ahead for winter</h2>
        <p>
          Schedule heating maintenance before you rely on the system every day. If you’re adding a room,
          ask about <Link href="/ductless-mini-splits">ductless heating</Link>. For a larger replacement,
          we can discuss <Link href="/financing">financing for qualifying installations</Link>.
        </p>
      </div>
    </RepairService>
  );
}
