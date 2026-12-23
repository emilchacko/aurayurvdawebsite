import Link from "next/link";
import { siteConfig } from "@/config/site";

const testimonials = [
  {
    name: "Biji Mathews",
    concern: "Allergy and sinus",
    quote:
      "The consultation felt thorough and unhurried, with practical diet advice alongside the prescribed treatment plan.",
    href: "/treatments/",
  },
  {
    name: "Deepu Joseph Thomas",
    concern: "Consultation experience",
    quote:
      "The doctor was friendly, patient and professional, taking the time to understand my concerns and explain the treatment clearly.",
    href: "/doctor/",
  },
  {
    name: "mahima jose",
    concern: "Postnatal care",
    quote:
      "I had a wonderful experience with the postnatal care. The doctor is extremely friendly, kind, approachable and supportive.",
    href: "/treatments/prasavaraksha/",
  },
  {
    name: "Sreeraj Babu",
    concern: "Dandruff care",
    quote:
      "The treatment was gentle and actually worked well. I noticed a difference in a short time and my scalp feels much better now.",
    href: "/treatments/ayurvedic-dandruff-treatment/",
  },
  {
    name: "joby sara",
    concern: "Heel pain",
    quote:
      "Excellent treatment and care. I went in with heel pain and have seen a noticeable improvement after treatment.",
    href: "/treatments/back-pain-joint-pain-care/",
  },
  {
    name: "Sindhu Joseph",
    concern: "Knee pain",
    quote:
      "Pleasant atmosphere. I went for knee pain and feel much better after treatment.",
    href: "/treatments/back-pain-joint-pain-care/",
  },
] as const;

export function GoogleReviewTestimonials() {
  return (
    <>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((testimonial) => (
          <article
            key={`${testimonial.name}-${testimonial.concern}`}
            className="flex min-h-64 flex-col rounded-xl border border-[#d6ddd2] bg-white p-5 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">
              {testimonial.concern}
            </p>
            <blockquote className="mt-4 flex-1 font-serif text-xl leading-8 text-[#1d3026]">
              “{testimonial.quote}”
            </blockquote>
            <div className="mt-5 border-t border-[#e5e9e1] pt-4">
              <p className="text-sm font-semibold text-[#34463b]">
                {testimonial.name}
              </p>
              <p className="mt-1 text-xs text-[#58665c]">Google review</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-[#d1d9ce] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-6 text-[#58665c]">
          Selected Google feedback reflects individual experiences. Results vary, and no review promises a particular outcome.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={siteConfig.googleBusinessProfileReviewUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#214d3a] px-5 text-sm font-semibold text-white"
          >
            Read Google reviews
          </a>
          <Link
            href="/review-qr/"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-[#214d3a] px-5 text-sm font-semibold text-[#214d3a]"
          >
            Print review QR
          </Link>
          <Link
            href="/ayurarogyam/reviews/"
            className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-[#214d3a] px-5 text-sm font-semibold text-[#214d3a]"
          >
            Ayurarogyam patient reviews
          </Link>
        </div>
      </div>
    </>
  );
}
