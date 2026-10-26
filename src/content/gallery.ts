export type GalleryCategory = "The Clinic" | "Treatment Rooms" | "Consultation";

export type GalleryImage = {
  src: string;
  alt: string;
  caption: string;
  category: GalleryCategory;
  width: number;
  height: number;
  showFull?: boolean;
};

const base = "/images/clinic";

export const galleryImages: GalleryImage[] = [
  {
    src: `${base}/clinic-entrance-glass-frontage-thiruvalla.jpeg`,
    alt: "Glass frontage and entrance of Aura Ayurveda clinic in Thiruvalla, Kerala",
    caption: "Clinic entrance in Thiruvalla",
    category: "The Clinic",
    width: 960,
    height: 1280,
  },
  {
    src: `${base}/reception-waiting-area-wooden-panelling.jpeg`,
    alt: "Reception and waiting area with wooden panelling and seating at Aura Ayurveda, Thiruvalla",
    caption: "Reception and waiting area",
    category: "The Clinic",
    width: 960,
    height: 1280,
  },
  {
    src: `${base}/aura-ayurveda-logo-wall-signage.jpeg`,
    alt: "Aura Ayurveda logo signage on a wooden slat wall inside the clinic",
    caption: "Aura Ayurveda signage",
    category: "The Clinic",
    width: 960,
    height: 1280,
  },
  {
    src: `${base}/treatment-room-ayurvedic-medicine-shelves.jpeg`,
    alt: "Ayurvedic treatment room with a massage table and shelves of Ayurvedic medicines at Aura Ayurveda",
    caption: "Treatment room with Ayurvedic medicines",
    category: "Treatment Rooms",
    width: 960,
    height: 1280,
  },
  {
    src: `${base}/treatment-room-massage-table-corner.jpeg`,
    alt: "Quiet corner of the Ayurvedic treatment room with a massage table and cane stools",
    caption: "Quiet treatment room corner",
    category: "Treatment Rooms",
    width: 960,
    height: 1280,
    showFull: true,
  },
  {
    src: `${base}/treatment-room-table-and-consultation-room-door.jpeg`,
    alt: "Ayurvedic treatment table with the consultation room beyond at Aura Ayurveda",
    caption: "Treatment table beside the consultation room",
    category: "Treatment Rooms",
    width: 1280,
    height: 960,
  },
  {
    src: `${base}/doctor-consultation-desk-dr-lidiya-thomas.jpeg`,
    alt: "Dr. Lidiya Thomas, Ayurveda doctor, at her consultation desk at Aura Ayurveda, Thiruvalla",
    caption: "Dr. Lidiya Thomas at the consultation desk",
    category: "Consultation",
    width: 1280,
    height: 960,
  },
  {
    src: `${base}/ayurvedic-consultation-pulse-examination-a.jpeg`,
    alt: "Dr. Lidiya Thomas examining a patient with a stethoscope during an Ayurvedic consultation at Aura Ayurveda",
    caption: "Examination during a consultation",
    category: "Consultation",
    width: 960,
    height: 1280,
  },
  {
    src: `${base}/ayurvedic-consultation-pulse-examination-b.jpeg`,
    alt: "Ayurvedic doctor consulting with a patient in the consultation room at Aura Ayurveda, Thiruvalla",
    caption: "One-to-one consultation with the doctor",
    category: "Consultation",
    width: 960,
    height: 1280,
  },
];

export const galleryCategories: GalleryCategory[] = [
  "The Clinic",
  "Treatment Rooms",
  "Consultation",
];
