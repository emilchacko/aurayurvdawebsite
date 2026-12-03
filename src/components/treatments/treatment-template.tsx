import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { RelatedArticles } from "@/components/content/related-content";
import { siteConfig } from "@/config/site";
import type { Treatment } from "@/content/treatments";
import { getWhatsAppUrl, withBasePath } from "@/lib/site";

export function TreatmentTemplate({ treatment }: { treatment: Treatment }) {
  const isVaricoseVeinPage = treatment.slug === "varicose-vein-care";

  return (
    <div className="space-y-12">
      <section className="border-b border-[#d8ded4] pb-8">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#a05435]">{treatment.category} · {siteConfig.locationLabel}</p>
        <h1 className="mt-3 max-w-3xl font-serif text-4xl leading-[1.1] text-[#1d3026] sm:text-5xl">{treatment.title} in Thiruvalla</h1>
        <p className="mt-4 max-w-3xl text-base leading-7 text-[#58665c]">{treatment.description}</p>

        <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
          <a data-track-position="treatment_content" href={getWhatsAppUrl(`Hello, I would like to enquire about ${treatment.title} at ${siteConfig.businessName} in ${siteConfig.locationLabel}. Please share availability and suitability details.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#214d3a] px-5 text-sm font-semibold text-white">Ask about this service on WhatsApp</a>
          <Button href="/contact" variant="secondary" className="min-h-12">Call or visit the clinic</Button>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-[0.95fr_1.05fr]">
        <Image src={withBasePath(treatment.image)} alt={treatment.imageAlt} width={900} height={620} sizes="(max-width: 767px) 100vw, 45vw" className={isVaricoseVeinPage ? "aspect-square w-full rounded-lg bg-[#f4f3ed] p-3 object-contain md:aspect-auto md:min-h-72" : "aspect-[1.45/1] w-full rounded-lg object-cover md:aspect-auto md:h-full md:min-h-72"} />
        <div className="grid gap-6">
          <div className="border-t-2 border-[#a05435] bg-[#edf0e8] p-5">
            <h2 className="font-serif text-2xl text-[#1d3026]">Who this service supports</h2>
            <p className="mt-3 text-sm leading-7 text-[#58665c]">{treatment.whoItsFor}</p>
          </div>
          <div className="border-t-2 border-[#214d3a] bg-white p-5">
            <h2 className="font-serif text-2xl text-[#1d3026]">What to expect</h2>
            <p className="mt-3 text-sm leading-7 text-[#58665c]">{treatment.whatToExpect}</p>
          </div>
        </div>
      </section>

      <section className="rounded-lg bg-[#f4f3ed] p-5 sm:p-6">
        <p className="text-sm leading-7 text-[#58665c]">
          Your doctor plans care after an individual consultation. Continue appropriate medical care and prescribed treatment for your health conditions.
        </p>
      </section>

      <section aria-labelledby="treatment-faq-heading">
        <h2 id="treatment-faq-heading" className="font-serif text-3xl text-[#1d3026]">
          Questions about {treatment.title.toLowerCase()}
        </h2>
        <div className="mt-4 divide-y divide-[#d8ded4] border-y border-[#d8ded4]">
          <details className="group py-4">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#1d3026] [&::-webkit-details-marker]:hidden">
              Who may want to enquire about this service?
              <span aria-hidden="true" className="shrink-0 text-xl text-[#a05435] group-open:rotate-45">+</span>
            </summary>
            <p className="pb-2 pt-3 text-sm leading-7 text-[#58665c]">{treatment.whoItsFor}</p>
          </details>
          <details className="group py-4">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#1d3026] [&::-webkit-details-marker]:hidden">
              What happens before care is planned?
              <span aria-hidden="true" className="shrink-0 text-xl text-[#a05435] group-open:rotate-45">+</span>
            </summary>
            <p className="pb-2 pt-3 text-sm leading-7 text-[#58665c]">{treatment.whatToExpect}</p>
          </details>
          <details className="group py-4">
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-semibold text-[#1d3026] [&::-webkit-details-marker]:hidden">
              How can I check availability and visit details?
              <span aria-hidden="true" className="shrink-0 text-xl text-[#a05435] group-open:rotate-45">+</span>
            </summary>
            <p className="pb-2 pt-3 text-sm leading-7 text-[#58665c]">
              Message the clinic to ask about appointment availability, suitability and practical details before visiting.
            </p>
          </details>
        </div>
      </section>

      <section className="rounded-lg bg-[#214d3a] p-5 text-white sm:p-7">
        <h2 className="font-serif text-3xl">Talk it through with the clinic</h2>
        <p className="mt-3 max-w-2xl text-sm leading-7 text-white/80">
          Ask the clinic about {treatment.title.toLowerCase()}, appointment availability and the consultation process. {siteConfig.businessName} is in {siteConfig.locationLabel}.
        </p>
        <div className="mt-5 grid gap-3 sm:flex sm:flex-wrap">
          <a data-track-position="treatment_content" href={getWhatsAppUrl(`Hello, I would like to enquire about ${treatment.title} at ${siteConfig.businessName} in ${siteConfig.locationLabel}.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-[#214d3a]">Ask on WhatsApp</a>
          <Link href="/treatments" className="inline-flex min-h-12 items-center justify-center rounded-full border border-white/60 px-5 text-sm font-semibold text-white">Explore other services</Link>
        </div>
      </section>
      <RelatedArticles treatmentSlug={treatment.slug} />
    </div>
  );
}
