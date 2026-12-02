import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const montserrat = localFont({
  variable: "--font-montserrat",
  display: "swap",
  src: [
    {
      path: "../public/fonts/montserrat-regular-subset.woff2",
      weight: "400",
      style: "normal",
    },
    {
      path: "../public/fonts/montserrat-bold-subset.woff2",
      weight: "700",
      style: "normal",
    },
  ],
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.serenitybali.com"),
  title: "Serenity Bali | A Green, Serene Home in Canggu",
  description:
    "Family-owned eco stays, daily yoga, plant-based food and spa rituals, just 150 metres from Nelayan Beach in Canggu, Bali.",
  icons: {
    icon: "/images/generated/serenity-logo-f2b5ddd0.webp",
  },
  openGraph: {
    title: "Serenity Bali | A Green, Serene Home in Canggu",
    description: "Eco stays, daily yoga, plant-based food and spa rituals near Nelayan Beach.",
    images: [{ url: "/images/generated/promo-02-1200-f067d682.webp", width: 1200, height: 800, alt: "Serenity Bali pool and tropical gardens" }],
  },
};

export const viewport: Viewport = {
  themeColor: "#173f35",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body className={montserrat.variable}>{children}</body>
    </html>
  );
}
