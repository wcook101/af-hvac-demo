import Link from "next/link";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import { site } from "@/lib/site";

export function PageHeader({
  eyebrow,
  title,
  crumb,
  path,
  children,
  primaryHref,
  primaryLabel = "Request an Estimate",
}: {
  eyebrow: string;
  title: string;
  crumb: string;
  path: string;
  children: React.ReactNode;
  primaryHref?: string;
  primaryLabel?: string;
}) {
  return (
    <header className="border-b border-white/10 bg-navy-deep px-4 py-16 md:px-6 md:py-20">
      <div className="mx-auto max-w-6xl">
        <Breadcrumbs path={path} current={crumb} />
        <p className="text-sm font-semibold uppercase tracking-[0.22em] text-copper">{eyebrow}</p>
        <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold leading-tight tracking-tight text-cream sm:text-5xl">
          {title}
        </h1>
        <div className="mt-5 max-w-2xl text-lg leading-relaxed text-muted">{children}</div>
        {primaryHref ? (
          <div className="mt-8 flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
            <Link href={primaryHref} className="btn-copper h-12 px-6">
              {primaryLabel}
            </Link>
            <a href={site.phoneHref} className="btn-ghost h-12 px-6">
              Call {site.phoneDisplay}
            </a>
          </div>
        ) : (
          <a href={site.phoneHref} className="btn-copper mt-8 h-12 px-6">
            Call Now
          </a>
        )}
      </div>
    </header>
  );
}
