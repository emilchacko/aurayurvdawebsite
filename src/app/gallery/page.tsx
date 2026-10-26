import Image from "next/image";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { siteConfig } from "@/config/site";
import { galleryCategories, galleryImages } from "@/content/gallery";
import { buildMetadata } from "@/lib/seo";
import { siteUrl } from "@/lib/site";

export const metadata = buildMetadata({
  title: `Clinic Gallery | ${siteConfig.businessName}, Ayurveda Clinic in Thiruvalla`,
  description: `Photos of ${siteConfig.businessName} in ${siteConfig.locationLabel}: the clinic entrance, reception, Ayurvedic treatment rooms and consultation area.`,
  path: "/gallery",
});

export default function GalleryPage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "ImageGallery",
    name: `${siteConfig.businessName} clinic gallery`,
    url: `${siteUrl}/gallery/`,
    about: { "@type": "MedicalClinic", name: siteConfig.businessName },
    image: galleryImages.map((image) => ({
      "@type": "ImageObject",
      contentUrl: `${siteUrl}${image.src}`,
      name: image.caption,
      description: image.alt,
      width: image.width,
      height: image.height,
    })),
  };

  return (
    <Container>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, "\\u003c") }}
      />
      <section className="py-10 sm:py-14">
        <SectionHeading
          as="h1"
          eyebrow={`${siteConfig.businessName} · ${siteConfig.locationLabel}`}
          title="Take a look inside our clinic."
          description={`See the facilities you can expect when you visit ${siteConfig.businessName} in ${siteConfig.locationLabel}.`}
        />

        {galleryCategories.map((category) => (
          <div key={category} className="mt-10">
            <h2 className="font-serif text-2xl text-[#1d3026] sm:text-3xl">{category}</h2>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {galleryImages
                .filter((image) => image.category === category)
                .map((image) => (
                  <li key={image.src}>
                    <div className="overflow-hidden rounded-xl border border-[#d8ded4] bg-white shadow-sm">
                      <Image
                        src={image.src}
                        alt={image.alt}
                        width={image.width}
                        height={image.height}
                        sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                        className={`aspect-[4/3] w-full bg-[#edf0e8] ${image.showFull ? "object-contain" : "object-cover"}`}
                      />
                    </div>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
    </Container>
  );
}
