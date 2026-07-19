import type { Metadata } from "next";
import { Geist, Geist_Mono, Playfair_Display, Roboto_Mono } from "next/font/google";
import "./globals.css";
import { Navbar } from "./components/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const playfairDisplay = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  style: ["italic", "normal"],
  weight: ["400", "700"],
});

const robotoMono = Roboto_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const siteUrl = "https://heliosprocamera.studio";

export const metadata: Metadata = {
  // Primary SEO
  title: {
    default: "Helios Pro Camera | RAW Video Recording & Cinema LOG for Android",
    template: "%s | Helios Pro Camera",
  },
  description: "Professional cinema camera app for Android with RAW video recording, LOG profiles, 10-bit ProRes, film emulation LUTs, manual controls, waveform, histogram, and zebra stripes. Best FiLMiC Pro & MotionCam alternative for mobile filmmaking.",
  keywords: [
    "pro camera app android",
    "professional camera app android",
    "raw video recording android",
    "cinema camera app android",
    "LOG profile video android",
    "manual camera controls android",
    "mobile filmmaking app",
    "cinematic video android",
    "10-bit LOG video android",
    "ProRes recording android",
    "film emulation app",
    "color grading mobile",
    "waveform histogram camera",
    "zebra stripes video",
    "DSLR camera app android",
    "4K video recording android",
    "filmic pro alternative",
    "motioncam alternative",
    "mcpro24fps alternative",
    "protake alternative",
    "professional video recording app",
    "manual video camera android",
    "cinema camera mobile",
    "raw video capture android",
    "LOG video recording",
    "film grain camera app",
    "halation effect camera",
    "professional mobile cinematography",
  ],
  authors: [{ name: "Helios", url: siteUrl }],
  creator: "Helios",
  publisher: "Helios",

  // Canonical URL
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },

  // Open Graph
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Helios Pro Camera",
    title: "Helios Pro Camera | RAW Video Recording & Cinema LOG for Android",
    description: "Professional cinema camera app for Android with RAW video recording, LOG profiles, 10-bit ProRes, film emulation, and full manual controls. Shoot cinema-quality video on your phone.",
    images: [
      {
        url: "/helios-logo.png",
        width: 512,
        height: 512,
        alt: "Helios Pro Camera - Professional Cinema Camera App for Android",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Helios Pro Camera | RAW Video & Cinema LOG for Android",
    description: "Professional cinema camera app with RAW recording, LOG profiles, film emulation LUTs, and manual controls. The best mobile filmmaking app for Android.",
    images: ["/helios-logo.png"],
    creator: "@helioscamera",
  },

  // Icons
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.svg", type: "image/svg+xml" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
    ],
    apple: [
      { url: "/apple-icon.png", sizes: "180x180", type: "image/png" },
    ],
    shortcut: ["/favicon.ico"],
  },

  // Manifest
  manifest: "/manifest.json",

  // App-specific
  applicationName: "Helios Pro Camera",
  category: "Photography",

  // Additional
  other: {
    "google-site-verification": "", // Add your verification code here
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "black-translucent",
    "apple-mobile-web-app-title": "Helios Pro Camera",
    "format-detection": "telephone=no",
    "theme-color": "#FF9500",
  },
};

// Structured Data (JSON-LD)
const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "Helios Pro Camera",
      description: "Professional cinema camera app for Android with RAW video recording and LOG profiles",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      potentialAction: {
        "@type": "SearchAction",
        target: {
          "@type": "EntryPoint",
          urlTemplate: `${siteUrl}/docs?search={search_term_string}`,
        },
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "Helios",
      url: siteUrl,
      logo: {
        "@type": "ImageObject",
        url: `${siteUrl}/helios-logo.png`,
        width: 512,
        height: 512,
      },
      sameAs: [],
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#app`,
      name: "Helios Pro Camera",
      alternateName: ["HeliosCam", "Helios Camera", "Helios Cinema Camera"],
      description: "Professional cinema camera app for Android featuring RAW video recording, LOG profiles (S-Log, LogC, V-Log), 10-bit ProRes encoding, film emulation LUTs (Kodak Vision3, CineStill, Fujifilm Eterna), waveform monitor, histogram, false color, zebra stripes, and full manual controls for ISO, shutter speed, white balance, and focus.",
      applicationCategory: "PhotographyApplication",
      operatingSystem: "Android",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
        availability: "https://schema.org/InStock",
      },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "4.8",
        ratingCount: "500",
        bestRating: "5",
        worstRating: "1",
      },
      featureList: [
        "RAW Video Recording (8-bit/10-bit YUV)",
        "LOG Profile Support (S-Log2, S-Log3, LogC3, LogC4, V-Log, C-Log, D-Log)",
        "ProRes and H.265 Encoding",
        "Film Emulation LUTs (Kodak Vision3, CineStill 800T, Fujifilm Eterna)",
        "Real-time Film Grain and Halation Effects",
        "Professional Scopes (Waveform, Histogram, False Color, Zebra Stripes)",
        "Full Manual Controls (ISO, Shutter Speed, White Balance, Focus)",
        "4K Video Recording up to 120fps",
        "Multiple Aspect Ratios (16:9, 4:3, 21:9, 2.39:1)",
        "High Bitrate Recording up to 500Mbps",
        "Custom LUT Import (.cube files)",
        "Color Grading Desktop App",
      ],
      screenshot: [
        `${siteUrl}/phone1.png`,
        `${siteUrl}/phone2.png`,
        `${siteUrl}/phone3.png`,
      ],
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        {/* Logo for Google Search */}
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/icon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-icon.png" />

        {/* Preload first WebP frame for LCP optimization */}
        <link rel="preload" as="image" href="/frames/frame_000.webp" fetchPriority="high" />

        {/* Structured Data for SEO */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${geistSans.variable} ${geistMono.variable} ${playfairDisplay.variable} ${robotoMono.variable} antialiased`}
      >
        <Navbar />
        {children}
      </body>
    </html>
  );
}
