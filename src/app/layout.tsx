import type { Metadata, Viewport } from "next";
import { Archivo, Martian_Mono } from "next/font/google";
import { site } from "@/data/site";
import "./globals.css";

const archivo = Archivo({
  variable: "--font-sans",
  subsets: ["latin"],
  axes: ["wdth"],
  display: "swap",
});

const martian = Martian_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Ben Zlatin, software engineer and product builder",
    template: "%s · Ben Zlatin",
  },
  description: site.description,
  alternates: { canonical: "/" },
  openGraph: {
    title: "Ben Zlatin, software engineer and product builder",
    description: site.description,
    url: site.url,
    siteName: "Ben Zlatin",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ben Zlatin, software engineer and product builder",
    description: site.description,
  },
};

export const viewport: Viewport = {
  themeColor: "#0a0a0a",
  colorScheme: "dark light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning className={`${archivo.variable} ${martian.variable}`}>
      <head>
        {/* Scroll choreography only arms when motion is welcome. */}
        <script
          dangerouslySetInnerHTML={{
            __html:
              "if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion')",
          }}
        />
      </head>
      <body>{children}</body>
    </html>
  );
}
