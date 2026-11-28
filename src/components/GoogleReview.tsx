import { site } from "@/lib/site";

export function GoogleReview() {
  return (
    <section aria-labelledby="google-review-heading" className="border-t border-white/10 px-4 py-10 md:px-6">
      <div className="mx-auto flex max-w-6xl flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="max-w-2xl">
          <h2
            id="google-review-heading"
            className="font-display text-2xl font-semibold tracking-tight text-cream sm:text-3xl"
          >
            Have we helped with your heating or cooling?
          </h2>
          <p className="mt-2 text-base leading-relaxed text-muted">
            We appreciate your feedback. Share your experience with A&amp;F HVAC on Google.
          </p>
        </div>
        <a
          href={site.googleReviewHref}
          className="btn-ghost h-12 w-full shrink-0 px-6 sm:w-auto"
          target="_blank"
          rel="noopener noreferrer"
        >
          Leave a Google review
        </a>
      </div>
    </section>
  );
}
