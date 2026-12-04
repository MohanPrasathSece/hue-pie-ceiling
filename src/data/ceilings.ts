import ceilingHeroImg from "@/assets/ceiling-hero.jpg";
import ceilingLivingImg from "@/assets/ceiling-living.jpg";
import ceilingBedroomImg from "@/assets/ceiling-bedroom.jpg";

export interface CeilingCategory {
  slug: string;
  name: string;
  summary: string;
  image: string;
  isProposedCategory: true;
}

export interface CeilingDesignConcept {
  slug: string;
  name: string;
  categorySlug: string;
  categoryName: string;
  lightingStyle: string;
  image: string;
  gallery: string[];
  description: string;
  materialNote: string;
  finishNote: string;
  pricingStatus: "Request a Quote";
  /** Leave undefined until confirmed catalogue codes are supplied by Hue & Pie */
  designCode?: string;
  isSamplePlaceholder: true;
}

export const CEILING_CATEGORIES: CeilingCategory[] = [
  {
    slug: "false-ceiling-designs",
    name: "False Ceiling Designs",
    summary: "Proposed category for concealed cove lighting and dropped perimeter profiles.",
    image: ceilingHeroImg,
    isProposedCategory: true,
  },
  {
    slug: "modern-ceiling-designs",
    name: "Modern Ceiling Designs",
    summary: "Proposed category blending clean lines, recessed fixtures, and warm indirect illumination.",
    image: ceilingLivingImg,
    isProposedCategory: true,
  },
  {
    slug: "minimal-ceiling-designs",
    name: "Minimal Ceiling Designs",
    summary: "Proposed category focusing on flush surfaces, subtle shadow gaps, and uncluttered geometry.",
    image: ceilingBedroomImg,
    isProposedCategory: true,
  },
  {
    slug: "decorative-ceiling-designs",
    name: "Decorative Ceiling Designs",
    summary: "Proposed category for timber slat inlays, focal trims, and dining pendant zones.",
    image: ceilingHeroImg,
    isProposedCategory: true,
  },
  {
    slug: "living-room-ceiling-designs",
    name: "Living Room Ceilings",
    summary: "Proposed layouts proportioned for open living halls and seating conversation zones.",
    image: ceilingLivingImg,
    isProposedCategory: true,
  },
  {
    slug: "bedroom-ceiling-designs",
    name: "Bedroom Ceilings",
    summary: "Proposed layouts with glare-free warm bedside and headboard illumination.",
    image: ceilingBedroomImg,
    isProposedCategory: true,
  },
  {
    slug: "commercial-ceiling-designs",
    name: "Commercial Ceilings",
    summary: "Proposed ceiling layouts suited to studios, reception lobbies, and workspaces.",
    image: ceilingHeroImg,
    isProposedCategory: true,
  },
];

export const CEILING_DESIGNS: CeilingDesignConcept[] = [
  {
    slug: "perimeter-cove-living-design",
    name: "Warm Perimeter Cove Ceiling",
    categorySlug: "false-ceiling-designs",
    categoryName: "False Ceiling Designs",
    lightingStyle: "Indirect Cove",
    image: ceilingHeroImg,
    gallery: [ceilingHeroImg, ceilingLivingImg],
    description:
      "Illustrative sample design showing a recessed perimeter cove combined with warm indirect glow and discreet ceiling spotlights for main living spaces.",
    materialNote: "Base board and framing options are confirmed after site ceiling inspection.",
    finishNote: "Matte painted ceiling finishes paired with warm accent trims discussed during consultation.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "layered-lounge-ceiling-design",
    name: "Layered Lounge Ceiling Lighting",
    categorySlug: "living-room-ceiling-designs",
    categoryName: "Living Room Ceilings",
    lightingStyle: "Concealed & Accent",
    image: ceilingLivingImg,
    gallery: [ceilingLivingImg, ceilingHeroImg],
    description:
      "Illustrative inspiration pairing balanced living room illumination with clean ceiling planes that anchor seating and media zones.",
    materialNote: "Ceiling substrate and suspension hardware selected based on site slab height.",
    finishNote: "Finish sheen and luminaire temperatures finalised with your Hue & Pie designer.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "serene-bedroom-cove-design",
    name: "Soft Headboard Glow Ceiling",
    categorySlug: "bedroom-ceiling-designs",
    categoryName: "Bedroom Ceilings",
    lightingStyle: "Soft Indirect",
    image: ceilingBedroomImg,
    gallery: [ceilingBedroomImg, ceilingHeroImg],
    description:
      "Illustrative sample bedroom ceiling direction concentrating ambient warmth along the headboard wall without harsh overhead glare.",
    materialNote: "Board depth and curtain pelmet recess configured during site measurement.",
    finishNote: "Calm matte tones coordinated with bedroom walls and curtains.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "minimal-shadow-gap-design",
    name: "Clean Linear & Shadow-Gap Profile",
    categorySlug: "minimal-ceiling-designs",
    categoryName: "Minimal Ceiling Designs",
    lightingStyle: "Recessed Linear",
    image: ceilingBedroomImg,
    gallery: [ceilingBedroomImg, ceilingLivingImg],
    description:
      "Illustrative minimalist design emphasizing flat uninterrupted ceiling geometry accented by slim architectural light channels.",
    materialNote: "Profile depths and access hatches confirmed during site survey.",
    finishNote: "Low-glare smooth matte finishes tailored to daylight orientation.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "modern-timber-trim-design",
    name: "Modern Wood-Trim Ceiling",
    categorySlug: "modern-ceiling-designs",
    categoryName: "Modern Ceiling Designs",
    lightingStyle: "Linear & Cove",
    image: ceilingHeroImg,
    gallery: [ceilingHeroImg, ceilingLivingImg],
    description:
      "Illustrative modern ceiling styling combining warm timber-look linear trim along the perimeter cove for architectural warmth.",
    materialNote: "Trim materials and framing details finalised once site conditions are reviewed.",
    finishNote: "Coordinated wood tone and matte plaster shades matched on site.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "decorative-focal-zone-design",
    name: "Decorative Dining Focal Ceiling",
    categorySlug: "decorative-ceiling-designs",
    categoryName: "Decorative Ceiling Designs",
    lightingStyle: "Pendant Focal",
    image: ceilingLivingImg,
    gallery: [ceilingLivingImg, ceilingHeroImg],
    description:
      "Illustrative decorative layout framing the dining table zone with stepped ceiling contours and dedicated focal luminaire support.",
    materialNote: "Fixture reinforcement and ceiling drops reviewed during site assessment.",
    finishNote: "Custom paint or accent finish direction confirmed during consultation.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
  {
    slug: "commercial-studio-grid-design",
    name: "Studio Reception Linear Ceiling",
    categorySlug: "commercial-ceiling-designs",
    categoryName: "Commercial Ceilings",
    lightingStyle: "Task & Ambient",
    image: ceilingHeroImg,
    gallery: [ceilingHeroImg, ceilingBedroomImg],
    description:
      "Illustrative commercial ceiling approach balancing crisp task lighting and welcoming perimeter glow for studios, lounges, and offices.",
    materialNote: "Grid, gypsum, and HVAC diffuser coordination confirmed after site inspection.",
    finishNote: "Durable matte surface options suited for commercial lighting levels.",
    pricingStatus: "Request a Quote",
    isSamplePlaceholder: true,
  },
];

export const MATERIAL_CONSIDERATIONS = [
  {
    title: "Substrate & Framing Options",
    detail: "Confirmed based on ceiling height, moisture exposure, and service routing during your site visit.",
  },
  {
    title: "Concealed Lighting Profiles",
    detail: "Cove recesses, curtain pelmet pockets, and linear light channels coordinated to your electrical layout.",
  },
  {
    title: "Surface Finishes",
    detail: "Smooth matte finishes and warm accent trims matched to your wall and flooring palette.",
  },
];
