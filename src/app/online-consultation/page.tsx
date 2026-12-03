import Link from "next/link";
import { Container } from "@/components/ui/container";
import { siteConfig } from "@/config/site";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Online Ayurvedic Consultation | ${siteConfig.businessName}`,
  description: `Enquire about an online Ayurvedic consultation with ${siteConfig.doctorName}, BAMS. Welcoming enquiries from India, NRIs and people living abroad.`,
  path: "/online-consultation",
});

const enquiryUrl = getWhatsAppUrl(
  `Hello, I would like to enquire about an online Ayurvedic consultation with ${siteConfig.businessName}. Please share availability, fees and how to arrange a consultation. I am contacting you from: `,
);

export default function OnlineConsultationPage() {
  return (
    <>
      <section className="bg-[#edf2eb] py-10 sm:py-16">
        <Container>
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a05435]">Ayurvedic care from home</p>
            <h1 className="mt-3 font-serif text-4xl leading-[1.08] text-[#1d3026] sm:text-5xl">
              Online Ayurvedic consultations
            </h1>
            <p className="mt-5 text-base leading-7 text-[#58665c] sm:text-lg sm:leading-8">
              Speak with {siteConfig.doctorName}, BAMS, from {siteConfig.businessName} in Kerala. Whether you live elsewhere in India, are an NRI, or are interested in Ayurveda from another country, you can enquire about an online consultation.
            </p>
            {siteConfig.englishConsultation ? (
              <p className="mt-3 text-sm leading-6 text-[#58665c]">{siteConfig.englishConsultationText}</p>
            ) : null}
            <a href={enquiryUrl} data-track-position="online_consultation_hero" data-treatment-name="general" target="_blank" rel="noreferrer" className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-[#214d3a] px-6 text-center text-sm font-semibold text-white transition hover:bg-[#183b2c]">
              Ask about an online consultation
            </a>
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid gap-8 lg:grid-cols-[1fr_0.85fr] lg:gap-16">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a05435]">A personal conversation</p>
              <h2 className="mt-3 font-serif text-3xl text-[#1d3026] sm:text-4xl">Start with your concerns.</h2>
              <p className="mt-4 text-sm leading-7 text-[#58665c] sm:text-base">
                An online consultation is an opportunity to discuss your health concerns, routines and questions with the doctor. Recommendations and next steps depend on your individual assessment.
              </p>
              <p className="mt-4 text-sm leading-7 text-[#58665c] sm:text-base">
                You can ask about skin and hair care, lifestyle and general wellness, or whether an online consultation is suitable for your concern.
              </p>
              <Link href="/doctor/" className="mt-5 inline-flex min-h-11 items-center text-sm font-semibold text-[#214d3a] underline underline-offset-4">
                Meet {siteConfig.doctorName}
              </Link>
            </div>

            <div className="rounded-xl border border-[#d8ded4] bg-white p-5 sm:p-7">
              <h2 className="font-serif text-2xl text-[#1d3026]">How to enquire</h2>
              <ol className="mt-4 space-y-4 text-sm leading-7 text-[#58665c]">
                <li><span className="font-semibold text-[#34463b]">1. Message the clinic.</span> Let us know where you are contacting us from and ask about an online consultation.</li>
                <li><span className="font-semibold text-[#34463b]">2. Check the details.</span> Ask about availability, fees, the consultation format and a suitable time for your time zone.</li>
                <li><span className="font-semibold text-[#34463b]">3. Agree on the next step.</span> The clinic can discuss whether an online consultation is appropriate and how to arrange it.</li>
              </ol>
              <a href={enquiryUrl} data-track-position="online_consultation_details" data-treatment-name="general" target="_blank" rel="noreferrer" className="mt-5 inline-flex min-h-12 w-full items-center justify-center rounded-full bg-[#214d3a] px-5 text-center text-sm font-semibold text-white transition hover:bg-[#183b2c]">
                Enquire on WhatsApp
              </a>
              <p className="mt-3 text-xs leading-5 text-[#58665c]">Please avoid sharing sensitive health information in your initial message.</p>
            </div>
          </div>

          <aside className="mt-10 border-l-2 border-[#a05435] bg-[#f6f3eb] px-5 py-4">
            <h2 className="font-serif text-xl text-[#1d3026]">Is online care right for me?</h2>
            <p className="mt-2 max-w-3xl text-sm leading-6 text-[#58665c]">
              Some concerns may need an in-person examination or local medical care. Ask the clinic about suitability and availability in your location. Online consultations are not for emergencies; seek urgent local medical help when needed.
            </p>
          </aside>
        </Container>
      </section>
    </>
  );
}
