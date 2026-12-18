export const BUSINESS = {
  name: "AMAZING CURTAINS & BLINDS",
  shortName: "Amazing Curtains & Blinds",
  tagline: "Style Your Windows. Elevate Your Space.",
  phoneDisplay: "+91 88474 77221",
  phoneHref: "tel:+918847477221",
  whatsappNumber: "918847477221",
  whatsappLink:
    "https://wa.me/918847477221?text=Hello%20Amazing%20Curtains%20%26%20Blinds%2C%20I%20am%20interested%20in%20your%20products.",
  addressFull:
    "3100/8, Kochar Market Rd, Opp. Valmiki Park, New Model Town, ESI Road, Model Gram, Ludhiana, Punjab 141002, India.",
  addressShort:
    "3100/8, Kochar Market Rd, Opp. Valmiki Park, New Model Town, ESI Road, Model Gram, Ludhiana, Punjab 141002.",
  mapsEmbedUrl:
    "https://www.google.com/maps?q=3100/8,+Kochar+Market+Rd,+Opp.+Valmiki+Park,+New+Model+Town,+Model+Gram,+Ludhiana,+Punjab+141002,+India&output=embed",
  mapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=3100/8+Kochar+Market+Rd+Opp+Valmiki+Park+Model+Gram+Ludhiana+Punjab+141002",
} as const;

export function buildWhatsAppProductLink(productTitle: string): string {
  const text = `Hello Amazing Curtains & Blinds, I am interested in your ${productTitle}.`;
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${encodeURIComponent(text)}`;
}

export interface ProductCollection {
  id: string;
  title: string;
  category: "Curtains" | "Blinds" | "Furnishings";
  subtitle: string;
  image: string;
  alt: string;
}

export const PRODUCT_COLLECTIONS: ProductCollection[] = [
  {
    id: "luxury-curtains",
    title: "Luxury Curtains",
    category: "Curtains",
    subtitle: "Tailored Floor-to-Ceiling Drapery",
    image: "/images/living-linen-drapes.jpg",
    alt: "Floor-to-ceiling champagne linen luxury curtains framing a sunlit living room",
  },
  {
    id: "sheer-curtains",
    title: "Sheer Curtains",
    category: "Curtains",
    subtitle: "Airy Daylight Diffusion",
    image: "/images/sheer-track.jpg",
    alt: "Architectural sheer white curtains gliding along a concealed ceiling track",
  },
  {
    id: "blackout-curtains",
    title: "Blackout Curtains",
    category: "Curtains",
    subtitle: "Restful Privacy & Light Control",
    image: "/images/bedroom-morning.jpg",
    alt: "Rich heavyweight blackout curtains softening bright morning light in a bedroom",
  },
  {
    id: "roller-blinds",
    title: "Roller Blinds",
    category: "Blinds",
    subtitle: "Sleek Architectural Minimalism",
    image: "/images/roller-shade.jpg",
    alt: "Minimalist woven roller blind mounted neatly above a contemporary window frame",
  },
  {
    id: "roman-blinds",
    title: "Roman Blinds",
    category: "Blinds",
    subtitle: "Soft Structured Window Folds",
    image: "/images/blinds-office.jpg",
    alt: "Structured horizontal window blinds framing crisp natural daylight",
  },
  {
    id: "zebra-blinds",
    title: "Zebra Blinds",
    category: "Blinds",
    subtitle: "Dual-Layer Day & Night Shades",
    image: "/images/blinds-living.jpg",
    alt: "Modern light-filtering horizontal zebra blinds casting clean sunlit bands",
  },
  {
    id: "vertical-blinds",
    title: "Vertical Blinds",
    category: "Blinds",
    subtitle: "Expansive Glass & Patio Solutions",
    image: "/images/sheer-sunset.jpg",
    alt: "Vertical sheer window vanes gently filtering warm evening sunlight",
  },
  {
    id: "window-furnishings",
    title: "Window Furnishings",
    category: "Furnishings",
    subtitle: "Bespoke Tracks, Rods & Tiebacks",
    image: "/images/bedroom-linen.jpg",
    alt: "Tailored pinch-pleat curtains styled with matching tiebacks and sculpted rod hardware",
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: "Curtains" | "Blinds" | "Textures";
  aspect: "tall" | "wide" | "square";
  image: string;
  alt: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: "gallery-living-room",
    title: "Luxury Living Room Curtains",
    category: "Curtains",
    aspect: "wide",
    image: "/images/tall-windows.jpg",
    alt: "Double-height luxury living room styled with flowing floor-to-ceiling curtains",
  },
  {
    id: "gallery-bedroom",
    title: "Modern Bedroom Curtains",
    category: "Curtains",
    aspect: "wide",
    image: "/images/suite-drapes.jpg",
    alt: "Modern bedroom featuring warm tailored champagne curtains and timber panelling",
  },
  {
    id: "gallery-roller",
    title: "Contemporary Roller Blinds",
    category: "Blinds",
    aspect: "wide",
    image: "/images/blinds-window.jpg",
    alt: "Contemporary window blinds filtering warm indoor daylight",
  },
  {
    id: "gallery-sheer-white",
    title: "Sheer White Curtains",
    category: "Curtains",
    aspect: "wide",
    image: "/images/hallway-sheer.jpg",
    alt: "Minimalist corridor lined with luminous sheer white curtains",
  },
  {
    id: "gallery-blackout",
    title: "Premium Blackout Curtains",
    category: "Curtains",
    aspect: "wide",
    image: "/images/blackout-velvet.jpg",
    alt: "Plush velvet blackout curtain paired with deep sage architectural doors",
  },
  {
    id: "gallery-treatments",
    title: "Designer Window Treatments",
    category: "Curtains",
    aspect: "wide",
    image: "/images/bedroom-curtains.jpg",
    alt: "Designer layered bedroom window treatments combining soft patterned drapes and blinds",
  },
  {
    id: "gallery-zebra",
    title: "Zebra Blinds",
    category: "Blinds",
    aspect: "tall",
    image: "/images/blinds-shadows.jpg",
    alt: "Geometric daylight patterns across blinds paired with rich side drapery",
  },
  {
    id: "gallery-textures",
    title: "Close-up Fabric Textures",
    category: "Textures",
    aspect: "square",
    image: "/images/textile-cream.jpg",
    alt: "Close-up detail of luminous champagne-ivory silk drapery folds",
  },
];

export const WHY_CHOOSE_US = [
  {
    title: "Elegant Designs",
    description:
      "Curated silhouettes, soft pleats, and modern blind profiles tailored for refined interiors.",
  },
  {
    title: "Premium Fabrics",
    description:
      "Tactile linens, airy sheers, and rich blackout weaves selected for drape and longevity.",
  },
  {
    title: "Personalized Solutions",
    description:
      "Made-to-measure sizing and layered styling matched to your light, privacy, and room proportions.",
  },
  {
    title: "Professional Guidance",
    description:
      "Dedicated selection support from fabric pairing to hardware finishing at our Ludhiana showroom.",
  },
] as const;

export const NAV_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Products", href: "#products" },
  { label: "Gallery", href: "#gallery" },
  { label: "Contact", href: "#contact" },
] as const;
