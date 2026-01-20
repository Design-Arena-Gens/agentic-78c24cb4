import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Agentic Clic | Fonctionnalités clés pour vos agents autonomes",
  description:
    "Découvrez comment Agentic Clic orchestre des agents autonomes, automatise vos flux métiers et offre des insights en temps réel pour accélérer l'innovation.",
  keywords: [
    "Agentic Clic",
    "agents autonomes",
    "automatisation",
    "orchestration IA",
    "workflows intelligents",
  ],
  authors: [{ name: "Agentic Clic" }],
  metadataBase: new URL("https://agentic-78c24cb4.vercel.app"),
  openGraph: {
    title: "Agentic Clic | Fonctionnalités clés",
    description:
      "La plateforme qui unifie agents autonomes, connecteurs métiers et supervision en temps réel.",
    url: "https://agentic-78c24cb4.vercel.app",
    siteName: "Agentic Clic",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Agentic Clic | Fonctionnalités clés",
    description:
      "Pilotez des agents IA connectés à vos outils avec supervision, gouvernance et analytics.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
