import type { Metadata } from "next";
import { Space_Grotesk, Inter } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";
import { JsonLd } from "@/components/JsonLd";
import { organizationLd, websiteLd, SITE_URL } from "@/lib/structured-data";

// Titres : Space Grotesk (sans empattement). La variable garde le nom
// `--font-serif` pour ne pas casser les classes `font-serif` existantes,
// mais pointe désormais vers une police sans serif.
const serif = Space_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "DULEME AND CIE — Cabinet de conseil stratégique pour dirigeants de PME",
    template: "%s — DULEME AND CIE",
  },
  description:
    "DULEME AND CIE accompagne les dirigeants de PME sur les décisions qui engagent durablement leur entreprise — celles où une erreur stratégique se paie en centaines de milliers d'euros, ou en années.",
  applicationName: "DULEME AND CIE",
  authors: [{ name: "DULEME AND CIE" }],
  keywords: [
    "conseil stratégique",
    "décision stratégique",
    "dirigeant",
    "PME",
    "gouvernance",
    "arbitrage",
  ],
  openGraph: {
    type: "website",
    locale: "fr_FR",
    siteName: "DULEME AND CIE",
    url: "/",
    title: "DULEME AND CIE — Cabinet de conseil stratégique pour dirigeants de PME",
    description:
      "Nous accompagnons les dirigeants sur les décisions qui engagent durablement leur entreprise. Éviter l'erreur stratégique, décider juste, sur ce qui compte vraiment.",
    images: [
      {
        url: "/og.jpg",
        width: 1200,
        height: 630,
        alt: "DULEME AND CIE — Cabinet de conseil stratégique.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "DULEME AND CIE — Cabinet de conseil stratégique",
    description:
      "Les décisions qui engagent votre entreprise, votre patrimoine, dix ans de travail. Nous aidons les dirigeants à décider juste.",
    images: ["/og.jpg"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

// Pose le thème avant le premier rendu (évite le flash clair→sombre).
const themeInit = `try{var t=localStorage.getItem('duleme-theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark')}}catch(e){}`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr" className={`${serif.variable} ${sans.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
        <JsonLd data={organizationLd} />
        <JsonLd data={websiteLd} />
      </head>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
