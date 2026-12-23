import type { Metadata } from "next";
import Link from "next/link";
import { AyurarogyamGoogleReviews, ayurarogyamReviews } from "@/components/content/ayurarogyam-google-reviews";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";

const pageTitle = "Ayurarogyam Ayurveda Clinic Reviews | Dr. Lidiya Thomas";
const pageDescription =
  "Read concern-specific Google reviews of Ayurarogyam Ayurveda Clinic in Manakachira, Thiruvalla, including back pain, postnatal care, massage and Ayurvedic consultations.";

export const metadata: Metadata = {
  ...buildMetadata({
    title: pageTitle,
    description: pageDescription,
    path: "/ayurarogyam/reviews",
  }),
  openGraph: {
    title: pageTitle,
    description: pageDescription,
    url: `${siteConfig.siteUrl}/ayurarogyam/reviews/`,
    siteName: siteConfig.businessName,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function AyurarogyamReviewsPage() {
  const reviewNames = ayurarogyamReviews.map((review) => review.name);

  const reviewsSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: pageTitle,
    description: pageDescription,
    url: `${siteConfig.siteUrl}/ayurarogyam/reviews/`,
    about: {
      "@type": "MedicalClinic",
      name: siteConfig.sisterConcern.name,
      address: {
        "@type": "PostalAddress",
        streetAddress: siteConfig.sisterConcern.address,
        addressLocality: "Thiruvalla",
        addressRegion: "Kerala",
        addressCountry: "IN",
      },
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(reviewsSchema).replace(/</g, "\\u003c"),
        }}
      />
      <Container>
        <section className="py-10 sm:py-14">
          <SectionHeading
            as="h1"
            eyebrow="Ayurarogyam · Google review themes"
            title="Ayurarogyam patient experiences by concern."
            description="A selection of publicly visible Google review themes from patients who consulted at Ayurarogyam Ayurveda Clinic in Manakachira, near Thiruvalla."
          />

          <div className="mt-6 flex flex-wrap gap-3">
            {[
              "Postnatal care",
              "Back and muscle pain",
              "Ayurvedic massage",
              "Pregnancy and postpartum care",
              "Piles and varicose vein care",
              "Personalized consultations",
            ].map((topic) => (
              <span
                key={topic}
                className="inline-flex min-h-11 items-center rounded-full border border-[#d6ddd2] bg-white px-4 text-sm font-semibold text-[#214d3a]"
              >
                {topic}
              </span>
            ))}
          </div>

          <p className="mt-6 max-w-3xl text-sm leading-7 text-[#58665c]">
            Reviewers mentioned consultation quality, postnatal care, back and muscle pain, Ayurvedic massage, inflammation, personalized treatment, piles and varicose vein care. These excerpts reflect individual experiences and do not establish a guaranteed treatment outcome.
          </p>

          <AyurarogyamGoogleReviews />

          <section className="mt-12 rounded-xl border border-[#d8ded4] bg-[#edf0e8] p-5 sm:p-7">
            <h2 className="font-serif text-3xl text-[#1d3026]">
              Discuss your concern with Ayurarogyam
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-7 text-[#58665c]">
              Each person is assessed individually. Ask Ayurarogyam about consultation availability, the right location and whether an in-person or other form of assessment is appropriate.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Link
                href="/ayurarogyam/"
                className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#214d3a] px-5 text-sm font-semibold text-white"
              >
                Clinic details
              </Link>
              <Link
                href="/contact/"
                className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#214d3a] px-5 text-sm font-semibold text-[#214d3a]"
              >
                Contact Aura Ayurveda
              </Link>
            </div>
          </section>

          <p className="mt-8 text-xs leading-5 text-[#58665c]">
            Source: Google reviews for Ayurarogyam Ayurveda Clinic. Review excerpts are reproduced with minimal editing for readability. Reviewer names are shown as provided publicly. {reviewNames.length} selected excerpts are presented on this page.
          </p>
        </section>
      </Container>
    </>
  );
}
