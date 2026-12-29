import type { Metadata } from "next";
import { Archivo_Black, DM_Sans, Geist, Yellowtail } from "next/font/google";
import "./globals.css";

const archivoBlack = Archivo_Black({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-archivo-black",
  display: "swap",
});

const yellowtail = Yellowtail({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-yellowtail",
  display: "swap",
});

const geist = Geist({
  subsets: ["latin"],
  variable: "--font-geist",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Ekschool.id — Discover Your Space | Portal Berita Pelajar & Gaya Hidup",
  description:
    "Portal media informasi digital, berita pendidikan, kehidupan sekolah & kampus, beasiswa, dan gaya hidup anak muda Bandung & Indonesia.",
  openGraph: {
    title: "Ekschool.id — Discover Your Space",
    description:
      "Berita terkini seputar dunia sekolah, kampus, beasiswa, kuliner, dan gaya hidup pelajar dari Ekschool.id.",
    url: "https://ekschool.id/",
    siteName: "Ekschool.id",
    locale: "id_ID",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      className={`${archivoBlack.variable} ${yellowtail.variable} ${geist.variable} ${dmSans.variable}`}
    >
      <body className="bg-[#F7F6F0] text-[#161616] antialiased">{children}</body>
    </html>
  );
}
