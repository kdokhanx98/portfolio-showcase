import type { Metadata } from "next";
import { Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Khaled - Mobile App Developer Portfolio",
  description: "Professional mobile app developer specializing in Flutter, React Native, and native iOS/Android development. View my projects and get in touch for collaboration.",
  keywords: ["mobile app developer", "Flutter", "React Native", "iOS", "Android", "portfolio"],
  authors: [{ name: "Khaled" }],
  creator: "Khaled",
  openGraph: {
    title: "Khaled - Mobile App Developer Portfolio",
    description: "Professional mobile app developer specializing in Flutter, React Native, and native iOS/Android development.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Khaled - Mobile App Developer Portfolio",
    description: "Professional mobile app developer specializing in Flutter, React Native, and native iOS/Android development.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body
        className={`${inter.variable} ${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
