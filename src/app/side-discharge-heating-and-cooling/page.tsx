import Image from "next/image";
import Link from "next/link";
import { DealerSection } from "@/components/Dealers";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { PageHeader } from "@/components/PageHeader";
import { PageSection } from "@/components/PageSection";
import { pageMeta, serviceJsonLd } from "@/lib/seo";
import { carrierSideDischargeVrfUrl } from "@/lib/site";

const title = "Carrier Side-Discharge VRF Systems | A&F HVAC | Walnutport, PA";
const description =
  "A&F HVAC can review Carrier side-discharge VRF systems for heating and cooling across several rooms or zones in Walnutport and throughout Lehigh, Northampton, and Carbon counties, PA.";

const photos = [
  {
    src: "/images/carrier-side-discharge-single.jpg",
    caption: "Single-fan side-discharge unit",
  },
  {
    src: "/images/carrier-side-discharge-dual-a.jpg",
    caption: "Dual-fan side-discharge unit",
  },
  {
    src: "/images/carrier-side-discharge-dual-b.jpg",
    caption: "Dual-fan side-discharge unit",
  },
] as const;

export const metadata = pageMeta(title, description, "/side-discharge-heating-and-cooling");

export default function SideDischargePage() {
  return (
    <main id="main">
      <JsonLd
        data={serviceJsonLd(
          "Carrier side-discharge VRF",
          description,
          "/side-discharge-heating-and-cooling",
        )}
      />
      <PageHeader
        eyebrow="Carrier VRF equipment"
        title="Carrier Side-Discharge VRF Systems"
        crumb="Carrier Side-Discharge VRF"
        path="/side-discharge-heating-and-cooling"
        primaryHref="/contact#estimate"
        primaryLabel="Request an Estimate"
      >
        <p>
          Carrier side-discharge VRF systems use a side-facing outdoor fan and can connect one outdoor
          unit to multiple indoor units. That makes them an option for projects that need heating and
          cooling across several rooms or zones. A&amp;F HVAC can review your layout and help you
          determine which equipment fits your property.
        </p>
      </PageHeader>

      <section className="px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto max-w-6xl">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-cream">
            Side-discharge outdoor units
          </h2>
          <ul className="mt-8 grid gap-4 sm:grid-cols-3">
            {photos.map((photo) => (
              <li key={photo.src} className="overflow-hidden rounded-3xl border border-white/10 bg-panel">
                <div className="relative aspect-square bg-white">
                  <Image
                    src={photo.src}
                    alt={photo.caption}
                    fill
                    sizes="(min-width: 640px) 22rem, 100vw"
                    className="object-contain p-3"
                  />
                </div>
                <p className="px-4 py-3 text-sm font-semibold text-cream">{photo.caption}</p>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted">Product photographs: Carrier.</p>
        </div>
      </section>

      <DealerSection />

      <PageSection title="One outdoor unit, several indoor units">
        <p>
          The outdoor fan faces the side of the cabinet. One outdoor unit can connect to more than one
          indoor unit, so the same system can serve several rooms or zones. A&amp;F HVAC looks at the
          layout before recommending equipment.
        </p>
        <p>
          The photographs show Carrier side-discharge outdoor units. This page does not list capacities,
          ratings, or which catalog configurations A&amp;F HVAC installs. Those details stay on{" "}
          <a
            href={carrierSideDischargeVrfUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-copper hover:underline"
          >
            Carrier’s VRF outdoor-unit catalog
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          , and A&amp;F HVAC confirms the equipment for a property during the estimate.
        </p>
      </PageSection>

      <PageSection title="Reviewed for the property" tone="deep">
        <p>
          Whether a Carrier side-discharge VRF system fits depends on the building, the rooms that need
          heating and cooling, and where an outdoor unit can sit. A&amp;F HVAC can compare it with other
          options, including{" "}
          <Link href="/ductless-mini-splits" className="text-copper hover:underline">
            ductless mini-splits
          </Link>
          ,{" "}
          <Link href="/heating" className="text-copper hover:underline">
            heating
          </Link>
          , and{" "}
          <Link href="/air-conditioning" className="text-copper hover:underline">
            air conditioning
          </Link>
          .
        </p>
        <p>
          <Link href="/financing" className="text-copper hover:underline">
            Financing
          </Link>{" "}
          may be available for qualifying major installation projects. Mention that when you request an
          estimate. Service is available from Walnutport throughout{" "}
          <Link href="/service-area#lehigh-county" className="text-copper hover:underline">
            Lehigh County
          </Link>
          ,{" "}
          <Link href="/service-area#northampton-county" className="text-copper hover:underline">
            Northampton County
          </Link>
          , and{" "}
          <Link href="/service-area#carbon-county" className="text-copper hover:underline">
            Carbon County
          </Link>
          .
        </p>
      </PageSection>

      <PageCta
        title="Request an estimate"
        text="Tell A&F HVAC about the property and the rooms or zones that need heating and cooling. Call 610-704-4419 or send the estimate form."
        estimateHref="/contact#estimate"
      />
    </main>
  );
}
