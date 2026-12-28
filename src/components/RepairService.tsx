import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { DealerSection } from "@/components/Dealers";
import { EstimateForm } from "@/components/EstimateForm";
import { InfinityCallout } from "@/components/InfinitySystem";
import { JsonLd } from "@/components/JsonLd";
import { TownLinks } from "@/components/TownLinks";
import { serviceJsonLd } from "@/lib/seo";
import { services, site } from "@/lib/site";

type Props = {
  path: "/heating" | "/air-conditioning" | "/refrigeration";
  heading: string;
  description: string;
  intro: string;
  question: string;
  symptoms: [string, string][];
  request: string;
  children: React.ReactNode;
};

export function RepairService({ path, heading, description, intro, question, symptoms, request, children }: Props) {
  const service = services.find((entry) => entry.href === path)!;
  return (
    <main id="main">
      <JsonLd data={serviceJsonLd(heading, description, path)} />
      <header className="border-b border-white/10 bg-navy-deep px-4 py-10 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-6xl items-center gap-8 lg:grid-cols-[1.45fr_1fr] lg:gap-14">
          <div>
            <Breadcrumbs path={path} current={service.navLabel} />
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-copper">Walnutport, Pennsylvania</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-balance text-cream sm:text-5xl">{heading}</h1>
            <p className="mt-5 text-lg leading-relaxed text-muted">{intro}</p>
            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <a href={site.phoneHref} className="btn-copper h-12 px-6">Call {site.phoneDisplay}</a>
              <a href="#estimate" className="btn-ghost h-12 px-6">Request an Estimate</a>
            </div>
            <p className="mt-5 text-sm text-muted">{site.experience} · {site.insurance} · {site.license}</p>
          </div>
          <Image src={service.image} alt={service.alt} width={720} height={540} loading="eager"
            sizes="(min-width: 1024px) 460px, 100vw"
            className="aspect-[2/1] w-full rounded-3xl object-cover lg:aspect-[4/3]" />
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6 md:py-16">
        <h2 className="text-3xl font-semibold tracking-tight text-cream">{question}</h2>
        <dl className="mt-7 grid gap-7 md:grid-cols-3">
          {symptoms.map(([issue, advice]) => (
            <div key={issue} className="border-t border-copper/50 pt-5">
              <dt className="font-display text-xl font-semibold text-cream">{issue}</dt>
              <dd className="mt-2 leading-relaxed text-muted">{advice}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="bg-navy-deep px-4 py-12 md:px-6 md:py-16">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="space-y-8 text-lg leading-relaxed text-muted [&_h2]:mb-3 [&_h2]:text-3xl [&_h2]:font-semibold [&_h2]:tracking-tight [&_h2]:text-cream [&_a]:text-copper [&_a]:underline [&_a]:underline-offset-4">
            {children}
            <div>
              <h2>What to include in your request</h2>
              <p>{request}</p>
              <p className="mt-3">For a repair, call <a href={site.phoneHref}>{site.phoneDisplay}</a> to check availability.</p>
            </div>
          </div>
          <EstimateForm initialService={service.title} />
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 md:px-6">
        <h2 className="text-3xl font-semibold tracking-tight text-cream">{service.navLabel} service near Walnutport</h2>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed text-muted">
          From {site.street} in Walnutport, A&amp;F HVAC serves{" "}
          <Link className="text-copper hover:underline" href="/service-area">Lehigh, Northampton and Carbon counties</Link>.
          If your town isn’t listed below, call to check coverage for your address.
        </p>
        <TownLinks />
      </section>
      {path !== "/refrigeration" && (
        <>
          <DealerSection tone="deep" />
          <div className="py-10"><InfinityCallout /></div>
        </>
      )}
    </main>
  );
}
