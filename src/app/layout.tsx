import type { Metadata } from "next";
import { Inter, Manrope, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SITE_URL, SITE_NAME } from "@/lib/seo";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const ibmMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-ibm-mono",
  weight: ["400", "500"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: `${SITE_NAME} — Engineering the Future of Connected Technology`,
    template: "%s — ADDsoft Technologies",
  },
  description:
    "ADDsoft Technologies Limited engineers self-service kiosks, LED video walls, digital signage, enterprise software, and precision steel enclosures from Cuttack, Odisha across India since 2005.",
  icons: {
    icon: [
      { url: "/icons/favicon-32x32.png?v=addsoft2", type: "image/png", sizes: "32x32" },
      { url: "/icons/favicon-16x16.png?v=addsoft2", type: "image/png", sizes: "16x16" },
      { url: "/icons/icon-192.png?v=addsoft2", type: "image/png", sizes: "192x192" },
      { url: "/icons/favicon-addsoft.ico?v=addsoft2", type: "image/x-icon", sizes: "any" },
    ],
    shortcut: [{ url: "/icons/favicon-addsoft.ico?v=addsoft2" }],
    apple: [{ url: "/icons/apple-touch-icon.png?v=addsoft2", sizes: "180x180", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${manrope.variable} ${ibmMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-warm text-charcoal">
        <MotionProvider>
          <CustomCursor />
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </MotionProvider>
      </body>
    </html>
  );
}
