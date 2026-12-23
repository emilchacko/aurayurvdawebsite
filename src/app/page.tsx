import Image from "next/image";
import Link from "next/link";
import { ClinicJsonLd } from "@/components/seo/clinic-json-ld";
import { LocationMapCards } from "@/components/content/location-map-cards";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { treatments } from "@/content/treatments";
import { siteConfig } from "@/config/site";
import { doctor } from "@/data/doctor";
import { buildMetadata } from "@/lib/seo";
import { getWhatsAppUrl, withBasePath } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Ayurveda Clinic in Thiruvalla | ${siteConfig.businessName}`,
  description: `Visit ${siteConfig.businessName}, an Ayurvedic clinic in ${siteConfig.locationLabel}. Contact the clinic to ask about consultations, services and directions.`,
  path: "/",
});

const focusAreas = [
  {
    title: "Hair & Scalp Care",
    summary: "Support for hair fall, dandruff, and scalp wellness.",
    image: "/images/focus-areas/hair-scalp.jpg",
    href: "/treatments/#ayurvedic-dandruff-treatment",
    linkLabel: "Explore hair care",
    message: "Hello, I would like to enquire about Ayurvedic hair and scalp care.",
    treatmentName: "hair",
  },
  {
    title: "Skin Wellness",
    summary: "Gentle guidance for skin care and everyday skin balance.",
    image: "/images/focus-areas/skin-wellness.jpg",
    href: "/treatments/ayurvedic-acne-treatment/",
    linkLabel: "Explore acne care",
    message: "Hello, I would like to enquire about Ayurvedic skin care consultations.",
    treatmentName: "skin",
  },
  {
    title: "Women’s Wellness",
    summary: "Personalized care for daily wellness and women’s health.",
    image: "/images/focus-areas/womens-wellness.png",
    href: "/contact/",
    linkLabel: "Consultation details",
    message: "Hello, I would like to enquire about women's wellness consultations.",
    treatmentName: "womens_wellness",
  },
  {
    title: "Digestive Wellness",
    summary: "Personalized guidance for IBS, bloating and digestive health.",
    image: "/images/blog/ibs-bloating-digestive-health-ayurveda.webp",
    href: "/blog/ibs-bloating-digestive-health-ayurveda/",
    linkLabel: "Explore digestive wellness",
    message: "Hello, I would like to enquire about Ayurvedic consultations for digestive health.",
    treatmentName: "digestive_wellness",
  },
  {
    title: "Pregnancy & Postnatal Care",
    summary: "Supportive care during pregnancy and recovery after birth.",
    image: "/images/focus-areas/pregnancy-postnatal.jpg",
    href: "/treatments/prasavaraksha/",
    linkLabel: "Explore postnatal care",
    message: "Hello, I would like to enquire about pregnancy and postnatal care.",
    treatmentName: "prasavaraksha",
  },
  {
    title: "Joint & Muscle Care",
    summary: "Ayurvedic support for discomfort and movement-related wellness.",
    image: "/images/focus-areas/joint-muscle.jpg",
    href: "/treatments/back-pain-joint-pain-care/",
    linkLabel: "Explore joint care",
    message: "Hello, I would like to enquire about Ayurvedic joint and muscle care.",
    treatmentName: "general",
  },
  {
    title: "Ayurvedic Therapies",
    summary: "Ayurvedic therapies selected by the doctor for your care plan.",
    image: "/images/focus-areas/ayurvedic-therapies.jpg",
    href: "/treatments/ayurvedic-body-therapies/",
    linkLabel: "Explore therapies",
    message: "Hello, I would like to enquire about Ayurvedic therapies.",
    treatmentName: "general",
  },
  {
    title: "Weight Management",
    summary: "Lifestyle and dietary guidance for sustainable wellness.",
    image: "/images/focus-areas/weight-management.jpg",
    href: "/treatments/udvarthanam/",
    linkLabel: "Explore Udvarthanam",
    message: "Hello, I would like to enquire about Ayurvedic weight management.",
    treatmentName: "general",
  },
  {
    title: "Ayurvedic Medicines",
    summary: "Ayurvedic medicines recommended by the doctor as part of your care plan.",
    image: "/images/focus-areas/ayurvedic-medicines.jpg",
    href: "/ayurveda/",
    linkLabel: "About consultations",
    message: "Hello, I would like to enquire about Ayurvedic medicines and consultations.",
    treatmentName: "general",
  },
];

const reasons = [
  "Meet your doctor before you book",
  "Understand your care plan and next steps",
  "Clear clinic location and directions",
  "Message the clinic directly on WhatsApp",
];

const steps = [
  "Start with a conversation",
  "Share what you need help with",
  "Discuss a suitable appointment",
  "Review your next steps with the doctor",
];

const faqs = [
  {
    question: "What happens during the first consultation?",
    answer:
      "The first consultation is an assessment-based discussion to understand the individual’s health goals, concerns, routines, and the most appropriate next steps.",
  },
  {
    question: "Do I need an appointment?",
    answer:
      "Appointments are recommended so the clinic can plan appropriate consultation time and follow-up care.",
  },
  {
    question: "Do you provide Ayurvedic medicines?",
    answer:
      "The doctor recommends Ayurvedic medicines as part of your care plan when they are needed.",
  },
  {
    question: "Where is the clinic located?",
    answer:
      `${siteConfig.businessName} is located at ${siteConfig.address.display}.`,
  },
  {
    question: "How do I book an appointment?",
    answer:
      "You can contact the clinic through the contact page, call, or WhatsApp to arrange a consultation.",
  },
];

export default function Home() {
  return (
    <>
      <ClinicJsonLd />
      <section className="bg-[#edf0e8]">
        <Container>
          <div className="grid items-center gap-8 py-8 sm:py-12 lg:grid-cols-[1.05fr_0.95fr] lg:gap-14 lg:py-16">
            <div className="order-1 lg:order-1">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a05435]">Ayurvedic clinic · {siteConfig.locationLabel}</p>
              <h1 className="mt-4 max-w-2xl font-serif text-4xl leading-[1.08] text-[#1d3026] sm:text-5xl lg:text-[3.5rem]">
                Natural Ayurvedic Care for Skin, Hair &amp; Overall Wellness
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[#58665c] sm:text-lg sm:leading-8">
                Personalised Ayurvedic consultations and wellness care with {siteConfig.doctorName}, BAMS, at {siteConfig.businessName}, Manjadi, Thiruvalla.
              </p>
              <div className="mt-7 grid gap-3 sm:flex sm:flex-wrap">
                <a data-track-position="hero" data-treatment-name="general" href={getWhatsAppUrl(`Hello, I would like to enquire about a consultation at ${siteConfig.businessName}, Manjadi, Thiruvalla.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#214d3a] px-6 text-sm font-semibold text-white transition hover:bg-[#183b2c]">
                  Chat with us on WhatsApp
                </a>
                <Link href="/online-consultation/" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#214d3a] bg-white px-6 text-sm font-semibold text-[#214d3a] transition hover:bg-[#edf2eb]">
                  Online consultation
                </Link>
                <Link href="#treatments" className="inline-flex min-h-12 items-center justify-center rounded-full border border-[#b9c7b8] bg-white px-6 text-sm font-semibold text-[#214d3a]">
                  Explore treatments
                </Link>
              </div>
              <p className="mt-3 text-sm text-[#58665c]">
                Skin and hair care · Postnatal care · Panchakarma · Wellness
              </p>
              {siteConfig.englishConsultation ? (
                <p className="mt-2 text-sm text-[#58665c]">
                  {siteConfig.englishConsultationLabel}.
                </p>
              ) : null}
            </div>

            <div className="relative order-2 mx-auto w-full max-w-md lg:order-2 lg:max-w-none">
              <div className="aspect-[4/4.3] overflow-hidden rounded-t-[12rem] rounded-b-xl bg-[#d7e0d5] sm:aspect-[4/3.4] lg:aspect-[4/4.3]">
                <Image src={withBasePath(doctor.photo)} alt={`${siteConfig.doctorName} at ${siteConfig.businessName}`} width={768} height={768} sizes="(max-width: 1023px) 100vw, 45vw" className="h-full w-full object-cover object-top" />
              </div>
              <div className="absolute inset-x-3 bottom-3 rounded-lg bg-[#faf9f5]/95 p-4 shadow-sm sm:inset-x-5 sm:bottom-5 sm:p-5">
                <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">Your Ayurveda doctor</p>
                <p className="mt-1 text-sm font-medium text-[#34463b]">{siteConfig.doctorName} · BAMS</p>
                <p className="text-sm text-[#58665c]">Aura Ayurveda · Manjadi, Thiruvalla</p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section aria-label="Clinic details" className="border-y border-[#d8ded4] bg-[#faf9f5]">
        <Container>
          <div className="grid gap-4 py-5 sm:grid-cols-3 sm:gap-6">
            <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">Clinic location</p><p className="mt-1 text-sm font-medium text-[#34463b]">{siteConfig.locationLabel}</p></div>
            <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">Speak directly</p><p className="mt-1 text-sm font-medium text-[#34463b]">Call or message the clinic</p></div>
            <div><p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">First step</p><p className="mt-1 text-sm font-medium text-[#34463b]">Ask about an appointment</p></div>
          </div>
        </Container>
      </section>

      <section className="bg-[#faf9f5] py-10 sm:py-14">
        <Container>
          <div className="grid gap-6 rounded-xl border border-[#d6e0d4] bg-[#edf2eb] p-5 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-10">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#a05435]">Care beyond the clinic</p>
              <h2 className="mt-3 font-serif text-3xl leading-tight text-[#1d3026] sm:text-4xl">Ayurvedic consultation, wherever you are.</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#58665c] sm:text-base">
                Connect with {siteConfig.doctorName}, BAMS, from home. We welcome online consultation enquiries from across India, NRIs and people living abroad.
                {siteConfig.englishConsultation ? ` ${siteConfig.englishConsultationText}` : ""}
              </p>
            </div>
            <Link href="/online-consultation/" className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#214d3a] px-6 text-center text-sm font-semibold text-white transition hover:bg-[#183b2c]">
              Explore online consultations
            </Link>
          </div>
        </Container>
      </section>

      <section className="bg-[#f4f3ed] py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="What can we help with?"
            title="Support for the concerns that matter most."
            description={`Explore the services available at ${siteConfig.businessName}.`}
          />

          <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-5 xl:grid-cols-4">
            {focusAreas.map((area) => (
              <article key={area.title} className="flex min-w-0 flex-col overflow-hidden rounded-xl border border-[#e2e5db] bg-[#fffefa]">
                <Link href={area.href} className="group flex flex-1 flex-col focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#214d3a]">
                  <Image
                    src={withBasePath(area.image)}
                    alt=""
                    width={640}
                    height={420}
                    sizes="(max-width: 1279px) 50vw, 25vw"
                    className="aspect-[1.55/1] w-full object-cover"
                  />
                  <div className="flex flex-1 flex-col px-4 pb-3 pt-4 sm:px-5 sm:pb-4 sm:pt-5">
                    <h3 className="font-serif text-lg leading-tight text-[#1d3026] sm:text-xl">{area.title}</h3>
                    <p className="mt-2 hidden text-sm leading-6 text-[#58665c] sm:block">{area.summary}</p>
                    <span className="mt-4 self-start sm:mt-auto sm:pt-4">
                      <span className="inline-flex min-h-11 max-w-full items-center rounded-full border border-[#cbd8ca] px-3 py-2 text-sm font-medium leading-5 text-[#214d3a] transition-colors group-hover:border-[#214d3a] group-hover:bg-[#edf2eb]">
                        {area.linkLabel}
                      </span>
                    </span>
                  </div>
                </Link>
                <div className="mx-4 border-t border-[#e5e9e1] sm:mx-5">
                  <a
                    href={getWhatsAppUrl(area.message)}
                    data-track-position="focus_area"
                    data-treatment-name={area.treatmentName}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={`Ask about ${area.title} on WhatsApp`}
                    className="inline-flex min-h-11 items-center gap-2 text-sm font-medium text-[#214d3a] transition-colors hover:text-[#a05435] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#214d3a]"
                  >
                    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="size-4 shrink-0">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M20 11.5a8 8 0 0 1-8 8 8.5 8.5 0 0 1-3.5-.8L4 20l1.3-4.2a8 8 0 1 1 14.7-4.3Z" />
                      <path strokeLinecap="round" d="M9 10.5h6M9 13.5h4" />
                    </svg>
                    WhatsApp
                  </a>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section id="treatments" className="py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Treatments"
            title="Treatments we offer."
            description="Explore our services and learn how a consultation guides care suited to your needs."
          />

          <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
            {treatments.map((treatment) => (
              <Link key={treatment.slug} href={`/treatments/${treatment.slug}`} className="group flex min-h-24 items-start justify-between gap-4 border-b border-[#d8ded4] py-5 transition hover:border-[#a05435]">
                <span>
                  <span className="block text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">{treatment.category}</span>
                  <span className="mt-1 block font-serif text-xl text-[#1d3026]">{treatment.title}</span>
                  <span className="mt-2 block text-sm leading-6 text-[#58665c]">{treatment.shortDescription}</span>
                </span>
                <span aria-hidden="true" className="mt-4 shrink-0 text-lg text-[#214d3a]">→</span>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-[#edf0e8] py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow={`Why ${siteConfig.businessName}?`}
            title="A calm, care-led clinic experience."
            description={`Ask about consultations, services and practical details at ${siteConfig.businessName}.`}
          />

          <div className="mt-7 grid gap-x-8 sm:grid-cols-2">
            {reasons.map((reason) => (
              <div key={reason} className="border-b border-[#d1d9ce] py-4">
                <p className="text-base font-medium text-[#34463b]">{reason}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 sm:py-16">
        <Container>
          <div className="grid items-center gap-7 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <div className="relative mx-auto aspect-[4/4.3] w-full max-w-sm overflow-hidden rounded-t-[10rem] rounded-b-lg bg-[#d7e0d5] md:max-w-none">
              <Image
                src={withBasePath(doctor.photo)}
                alt={siteConfig.doctorName}
                width={768}
                height={768}
                className="h-full w-full object-cover object-top"
              />
            </div>

            <div>
              <SectionHeading
                eyebrow="Meet the doctor"
                title={`Meet ${siteConfig.doctorName}.`}
                description={`${siteConfig.doctorName}, BAMS, welcomes you to discuss your concerns and questions at ${siteConfig.businessName}.`}
              />

              <p className="mt-5 max-w-xl text-sm leading-7 text-[#58665c]">Learn about the consultation process and what to expect. The doctor plans care after an individual assessment.</p>
              <Link href="/doctor" className="mt-5 inline-flex min-h-11 items-center font-semibold text-[#214d3a] underline underline-offset-4">Read the doctor profile</Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-[#d8ded4] bg-[#f4f3ed] py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="How it works"
            title="A clear, uncomplicated path to care."
            description="The exact treatment plan depends on individual assessment, which is why the process is framed as a guided consultation rather than a fixed protocol."
          />

          <div className="mt-7 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step, index) => (
              <div key={step} className="border-t-2 border-[#a05435] bg-white p-4 sm:p-5">
                <div className="text-xs font-semibold uppercase tracking-[0.12em] text-[#a05435]">
                  {index + 1}
                </div>
                <p className="mt-2 text-sm font-medium leading-6 text-[#34463b]">{step}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section id="locations" className="py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Visit Aura Ayurveda in Manjadi"
            title="Find the right clinic location."
            description="Aura Ayurveda is in Manjadi, Thiruvalla. Ayurarogyam is a separate sister clinic in Manakachira; check the location and hours before visiting."
          />
          <div className="mt-7">
            <LocationMapCards />
          </div>
        </Container>
      </section>

      <section className="bg-[#edf0e8] py-12 sm:py-16">
        <Container>
          <SectionHeading
            eyebrow="Google reviews"
            title="Read Google reviews."
            description={`Read current feedback about ${siteConfig.businessName} directly on Google.`}
          />

          <div className="mt-7 flex flex-col gap-4 border-y border-[#d1d9ce] py-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-xl text-sm leading-7 text-[#58665c]">Read current feedback directly on Google. Reviews and ratings are hosted by Google and may change over time.</p>
            <div className="flex flex-wrap gap-3">
              <a href={siteConfig.googleBusinessProfileReviewUrl} target="_blank" rel="noreferrer" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full bg-[#214d3a] px-5 text-sm font-semibold text-white">Review us on Google</a>
              <Link href="/review-qr/" className="inline-flex min-h-12 shrink-0 items-center justify-center rounded-full border border-[#214d3a] px-5 text-sm font-semibold text-[#214d3a]">Print our review QR code</Link>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow="FAQ"
            title="Helpful answers before the first visit."
            description="These are designed to be practical and honest, with placeholders where clinic-specific information still needs to be finalized."
          />

          <div className="mt-7 divide-y divide-[#d8ded4] border-y border-[#d8ded4]">
            {faqs.map((faq) => (
              <details key={faq.question} className="group py-4">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 font-serif text-xl text-[#1d3026] [&::-webkit-details-marker]:hidden">
                  {faq.question}<span aria-hidden="true" className="text-xl text-[#a05435] group-open:rotate-45">+</span>
                </summary>
                <p className="max-w-3xl pb-2 pt-3 text-sm leading-7 text-[#58665c]">{faq.answer}</p>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <section className="pb-12 sm:pb-16">
        <Container>
          <div className="rounded-xl bg-[#214d3a] p-5 text-white sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dfeae1]">Ready when you are</p>
            <h2 className="mt-3 max-w-2xl font-serif text-4xl sm:text-5xl">Ready to begin your Ayurvedic wellness journey?</h2>
            <div className="mt-6 grid gap-3 sm:flex sm:flex-wrap">
              <a data-track-position="home_footer" data-treatment-name="general" href={getWhatsAppUrl(`Hello, I would like to enquire about an Ayurvedic consultation at ${siteConfig.businessName} in ${siteConfig.locationLabel}.`)} target="_blank" rel="noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-full bg-white px-5 text-sm font-semibold text-[#214d3a]">Ask about a consultation</a>
              <Button href="/contact" variant="secondary" className="min-h-12">Visit and contact details</Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
