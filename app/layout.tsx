import type { Metadata } from "next";
import { Cormorant_Garamond, Montserrat, Poppins } from "next/font/google";
import "./globals.css";
import { BUSINESS } from "@/lib/data";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-cormorant",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-poppins",
  display: "swap",
});

const montserrat = Montserrat({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-montserrat",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("http://localhost:3000"),
  title:
    "AMAZING CURTAINS & BLINDS | Luxury Curtains & Window Blinds in Ludhiana",
  description:
    "Style Your Windows. Elevate Your Space. Discover bespoke luxury curtains, sheer drapes, blackout curtains, roller blinds, Roman blinds, zebra blinds, and custom window furnishings at Amazing Curtains & Blinds in Model Gram, Ludhiana, Punjab.",
  keywords: [
    "Amazing Curtains and Blinds",
    "Curtains in Ludhiana",
    "Window Blinds Ludhiana",
    "Luxury Curtains Model Town Ludhiana",
    "Sheer Curtains Ludhiana",
    "Blackout Curtains Punjab",
    "Roller Blinds Ludhiana",
    "Roman Blinds Ludhiana",
    "Zebra Blinds Ludhiana",
    "Vertical Blinds Ludhiana",
    "Kochar Market Road Curtains",
    "Window Furnishings Ludhiana",
  ],
  openGraph: {
    title: "AMAZING CURTAINS & BLINDS | Style Your Windows. Elevate Your Space.",
    description:
      "Bespoke luxury curtains, sheer drapes, blackout fabrics, and designer blinds in Model Gram, Ludhiana, Punjab.",
    type: "website",
    locale: "en_IN",
    siteName: "AMAZING CURTAINS & BLINDS",
    images: [
      {
        url: "/images/living-pleated-drapes.jpg",
        width: 1400,
        height: 1400,
        alt: "Luxury floor-to-ceiling curtains by Amazing Curtains & Blinds",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "HomeGoodsStore",
  name: BUSINESS.name,
  description:
    "Luxury window furnishing and interior styling showroom offering bespoke curtains, sheer drapes, blackout curtains, roller blinds, Roman blinds, zebra blinds, and vertical blinds in Ludhiana, Punjab.",
  slogan: BUSINESS.tagline,
  telephone: "+91-88474-77221",
  address: {
    "@type": "PostalAddress",
    streetAddress:
      "3100/8, Kochar Market Rd, Opp. Valmiki Park, New Model Town, ESI Road, Model Gram",
    addressLocality: "Ludhiana",
    addressRegion: "Punjab",
    postalCode: "141002",
    addressCountry: "IN",
  },
  areaServed: {
    "@type": "City",
    name: "Ludhiana",
  },
  sameAs: [BUSINESS.whatsappLink],
  makesOffer: [
    "Luxury Curtains",
    "Sheer Curtains",
    "Blackout Curtains",
    "Roller Blinds",
    "Roman Blinds",
    "Zebra Blinds",
    "Vertical Blinds",
    "Window Furnishings",
  ].map((item) => ({
    "@type": "Offer",
    itemOffered: {
      "@type": "Product",
      name: item,
    },
  })),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${cormorant.variable} ${poppins.variable} ${montserrat.variable} scroll-smooth`}
    >
      <body className="min-h-screen bg-ivory text-charcoal antialiased selection:bg-champagne selection:text-charcoal">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
        />
        {children}
      </body>
    </html>
  );
}
