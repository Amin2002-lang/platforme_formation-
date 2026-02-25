import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LayoutClientWrapper from "@/components/LayoutClientWrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "PFB | Plateforme Formation Burkina - Orientation & Expertise",
    template: "%s | PFB"
  },
  description: "La première plateforme digitale dédiée à la formation professionnelle au Burkina Faso. Trouvez les meilleures formations certifiantes à Ouagadougou, Bobo-Dioulasso et partout au pays.",
  keywords: ["formation professionnelle", "Burkina Faso", "Ouagadougou", "apprendre", "certifications", "emploi", "expertise"],
  authors: [{ name: "PFB Team" }],
  viewport: "width=device-width, initial-scale=1",
  robots: "index, follow",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="fr" className="scroll-smooth">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}
      >
        <LayoutClientWrapper>
          {children}
        </LayoutClientWrapper>
      </body>
    </html>
  );
}
