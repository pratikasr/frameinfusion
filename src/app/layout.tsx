import type { Metadata } from "next";
import { Inter, DM_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
});

export const metadata: Metadata = {
  title: "FRAMEINFUSION | Premium Video Editing Agency",
  description:
    "Elevate your storytelling with premium video editing services. Specialized in Wedding, Corporate, Political, YouTube, and Short-form content for creators and brands.",
  keywords: [
    "video editing",
    "premium editing",
    "wedding videography",
    "corporate video",
    "youtube editing",
    "content creation",
    "B2B video services",
  ],
  openGraph: {
    title: "FRAMEINFUSION | Premium Video Editing Agency",
    description:
      "We handle the edit. You handle the vision. Premium video editing for creators and brands.",
    type: "website",
    locale: "en_US",
    siteName: "FRAMEINFUSION",
  },
  twitter: {
    card: "summary_large_image",
    title: "FRAMEINFUSION | Premium Video Editing Agency",
    description:
      "We handle the edit. You handle the vision. Premium video editing for creators and brands.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${dmSans.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
