import Image from "next/image";
import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { PageCta } from "@/components/PageCta";
import { PageHeader } from "@/components/PageHeader";
import { serviceJsonLd } from "@/lib/seo";
import { services, site } from "@/lib/site";
import type { Town } from "@/lib/towns";

type Service = (typeof services)[number];
type TownPageProps = {
  town: Town;
  title: string;
  description: string;
  intro: string;
  topics: ReadonlyArray<readonly [Service["href"], string, string]>;
  resource: readonly [string, string, string];
  request: string;
};

export function TownPage({ town, title, description, intro, topics, resource, request }: TownPageProps) {
  const details = topics.map(([href, heading, text]) => ({
    service: services.find((item) => item.href === href)!,
    heading,
    text,
  }));
  const photo = details[0].service;
  const [note, url, label] = resource;
  return (
    <main id="main">
      <JsonLd data={{
        ...serviceJsonLd(title, description, town.path),
        areaServed: { "@type": "Place", name: `${town.name}, ${town.county}, Pennsylvania` },
      }} />
      <PageHeader eyebrow={town.county + ", Pennsylvania"} title={title} crumb={town.name + " HVAC"}
        path={town.path} primaryHref="/contact#estimate">
        <p>{intro}</p>
      </PageHeader>
      <section aria-label="Service options" className="mx-auto grid max-w-6xl gap-10 px-4 py-14 md:px-6 lg:grid-cols-[1.65fr_1fr] lg:py-20">
        <div className="divide-y divide-white/10">
          {details.map(({ service, heading, text }) => (
            <article key={service.href} className="py-8 first:pt-0 last:pb-0">
              <h2 className="font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl">{heading}</h2>
              <p className="mt-3 text-lg leading-relaxed text-muted">{text}</p>
              <Link className="mt-4 inline-block font-semibold text-copper hover:underline" href={service.href}>
                {service.title} <span aria-hidden="true">→</span>
              </Link>
            </article>
          ))}
        </div>
        <aside className="self-start overflow-hidden rounded-3xl border border-white/10 bg-panel">
          <Image src={photo.image} alt={photo.alt} width={720} height={540}
            sizes="(min-width: 1024px) 420px, 100vw" className="aspect-[4/3] w-full object-cover" />
          <div className="p-6 sm:p-8">
            <h2 className="font-display text-2xl font-semibold text-cream">Planning work in {town.name}?</h2>
            <p className="my-4 leading-relaxed text-muted">{note}</p>
            <a className="font-semibold text-copper hover:underline" href={url}>{label} <span aria-hidden="true">↗</span></a>
            <p className="mt-6 border-t border-white/10 pt-5 text-sm leading-6 text-muted">
              {site.experience} in Walnutport, PA<br />{site.license} · {site.insurance}
            </p>
            <Link href="/service-area" className="mt-3 inline-block text-sm font-semibold text-copper hover:underline">
              View our full service area
            </Link>
          </div>
        </aside>
      </section>
      <PageCta title={`Schedule HVAC service in ${town.name}`} text={request} estimateHref="/contact#estimate" />
    </main>
  );
}
