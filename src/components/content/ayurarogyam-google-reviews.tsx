import Link from "next/link";
import { siteConfig } from "@/config/site";

export const ayurarogyamReviews = [
  {
    name: "Shona Sunny",
    category: "Postnatal care",
    quote:
      "My experience with the Prasava Raksha treatment was truly wonderful. The doctor was very caring, patient, and explained everything clearly. I felt both physically and mentally relaxed after the treatment.",
  },
  {
    name: "Sreeraj Babu",
    category: "Muscle pain",
    quote:
      "The treatment for my muscle pain was very effective and brought great relief. She is very knowledgeable and explains everything in a simple and clear manner.",
  },
  {
    name: "Pooja Sudhi",
    category: "Inflammation and Kizhi",
    quote:
      "I visited due to inflammation in my body. She examined me carefully and suggested Kizhi. I took the treatment for 7 days and noticed improvement afterwards.",
  },
  {
    name: "Lovely Thomas",
    category: "Personalized consultation",
    quote:
      "The staff are warm, professional, and knowledgeable in Ayurvedic practices. The doctor took time to understand my concerns holistically and created a personalized treatment approach.",
  },
  {
    name: "Abhirami S Manoj",
    category: "Post-pregnancy care",
    quote:
      "I took post-pregnancy body care treatment and it was an excellent experience. Dr. Lidiya is kind and professional, explains everything clearly, and the treatment gave me good results.",
  },
  {
    name: "joby sara",
    category: "Individualised treatment",
    quote:
      "The doctor took time to understand my condition, lifestyle, and diet before starting medicines. The treatment was natural with no side effects, and I saw gradual but steady improvement.",
  },
  {
    name: "Anna Markose",
    category: "Pregnancy and postpartum back pain",
    quote:
      "I consulted for severe back pain during pregnancy and her Ayurvedic treatments and advice were very helpful throughout my pregnancy and postpartum journey.",
  },
  {
    name: "Lekha Kuriakose",
    category: "Back pain and prolapsed disc",
    quote:
      "I took treatment for back pain and a prolapsed disc. The doctor was friendly, listened carefully and discussed a treatment approach after understanding my medical history.",
  },
  {
    name: "sobha madhu",
    category: "Ayurvedic massage",
    quote:
      "I had an Ayurvedic massage for 5 days and it was a tremendous relief from stiff muscles. The therapeutic head massage was also very relaxing.",
  },
  {
    name: "Geethu Tinu",
    category: "Back pain and spine discomfort",
    quote:
      "I went to the clinic for back pain and spine problems. After seven days of treatment as advised, I noticed improvement and felt the doctor was friendly and followed up after treatment.",
  },
  {
    name: "Anila Anilkumar",
    category: "Piles care",
    quote:
      "I was experiencing significant difficulty from piles. I am now undergoing Dr. Lidiya's treatment and have found substantial relief from the symptoms.",
  },
  {
    name: "jessy kurian",
    category: "Varicose vein care",
    quote:
      "Good treatment for varicose vein.",
  },
  {
    name: "MINI RAJAN",
    category: "Consultation and medicines",
    quote:
      "Friendly doctor with effective medicines. She explains everything in detail and the fees are also nominal.",
  },
] as const;

export function AyurarogyamGoogleReviews({ preview = false }: { preview?: boolean }) {
  const reviews = preview ? ayurarogyamReviews.slice(0, 6) : ayurarogyamReviews;

  return (
    <>
      <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {reviews.map((review) => (
          <article
            key={`${review.name}-${review.category}`}
            className="flex min-h-72 flex-col rounded-xl border border-[#d6ddd2] bg-white p-5 sm:p-6"
          >
            <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">
              {review.category}
            </p>
            <blockquote className="mt-4 flex-1 font-serif text-lg leading-7 text-[#1d3026]">
              “{review.quote}”
            </blockquote>
            <div className="mt-5 border-t border-[#e5e9e1] pt-4">
              <p className="text-sm font-semibold text-[#34463b]">{review.name}</p>
              <p className="mt-1 text-xs text-[#58665c]">Google review</p>
            </div>
          </article>
        ))}
      </div>

      <div className="mt-6 flex flex-col gap-4 border-t border-[#d1d9ce] pt-6 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-6 text-[#58665c]">
          These excerpts describe individual experiences. Results vary, and no review promises a particular outcome.
        </p>
        <div className="flex flex-wrap gap-3">
          <a
            href={siteConfig.sisterConcern.mapUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#214d3a] px-5 text-sm font-semibold text-white"
          >
            View Ayurarogyam on Google
          </a>
          {preview ? (
            <Link
              href="/ayurarogyam/reviews/"
              className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#214d3a] px-5 text-sm font-semibold text-[#214d3a]"
            >
              Read all review themes
            </Link>
          ) : null}
        </div>
      </div>
    </>
  );
}
