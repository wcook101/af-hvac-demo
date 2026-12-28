import { TownPage } from "@/components/TownPage";
import { pageMeta } from "@/lib/seo";
import { towns } from "@/lib/towns";

const town = towns.walnutport;
const title = "Heating & AC Repair in Walnutport, PA";
const description =
  "Based on East Zimmer Drive in Walnutport, A&F HVAC repairs heating and air conditioning systems, services heat pumps and helps homeowners compare replacements.";

export const metadata = pageMeta(title + " | A&F HVAC", description, town.path);

export default function WalnutportPage() {
  return (
    <TownPage
      town={town}
      title={title}
      description={description}
      intro="A&F HVAC is based at 147 East Zimmer Drive in Walnutport. If your heat cuts out overnight or your AC runs all afternoon without cooling the house, call our family business for service on any major brand."
      topics={[
        [
          "/heating",
          "The heat comes on, then cuts out",
          "Does the blower stop after a few minutes, or does it keep pushing cool air through the vents? When you call, tell us the temperature you set and the reading on the thermostat. If you have more than one thermostat, let us know which parts of the house are staying warm. That helps us plan the repair visit.",
        ],
        [
          "/air-conditioning",
          "When the house won’t cool down",
          "A warm second floor and a whole house that won’t cool are different service calls. Tell us whether the airflow has changed, which rooms are affected and when the problem started. If this happens every summer, mention any work you’ve already had done so we can look beyond the latest symptoms.",
        ],
        [
          "/heat-pumps",
          "Is it time to replace both systems?",
          "If your AC needs a major repair but the heating system still works well, ask us to compare a cooling-only replacement with a heat pump. We’ll discuss what equipment could stay, how you heat the house now and what each option would change.",
        ],
      ]}
      resource={[
        "For a home near the canal or along Main Street, tell us where the outdoor unit sits and whether there’s access from the rear. For a new installation within the borough, check the borough’s forms before scheduling work.",
        "https://walnutportpa.org/blank-forms/",
        "Walnutport Borough forms",
      ]}
      request="Tell us your street, the equipment you use and whether you’ve lost heating or cooling throughout the house."
    />
  );
}
