import type { Metadata } from "next";
import { DM_Sans, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const dmSans = DM_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  variable: "--font-dm-sans",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://verdek.in"),
  title: "Verdek Informatik | Strategic Intelligence, Innovation & Technology",
  description: "Verdek Informatik is a next-generation strategic consulting, technology, and business transformation company enabling organizations to accelerate growth, improve operational performance, unlock innovation, and build sustainable competitive advantage.",
  keywords: [
    "Verdek Informatik",
    "Strategic Intelligence",
    "Go-to-Market Strategy",
    "GTM Partner",
    "Technology Consulting",
    "Business Transformation",
    "AI Decision Frameworks",
    "Enterprise Solutions",
    "Bangalore"
  ],
  authors: [{ name: "Verdek Informatik" }],
  icons: {
    icon: [
      { url: "/favicon.png", type: "image/png" },
      { url: "/favicon.ico", sizes: "any" }
    ],
    shortcut: "/favicon.png",
    apple: "/favicon.png",
  },
  openGraph: {
    title: "Verdek Informatik | Strategic Intelligence, Innovation & Technology",
    description: "Global Strategic & Go-to-Market (GTM) Partner, helping enterprises, startups, institutions, and governments navigate complexity.",
    url: "https://verdek.in",
    siteName: "Verdek Informatik",
    images: [
      {
        url: "/hero.jpg",
        width: 1200,
        height: 630,
        alt: "Verdek Informatik",
      },
    ],
    locale: "en_US",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${plusJakarta.variable}`}>
      <head>
        <link rel="icon" href="/favicon.png" type="image/png" />
      </head>
      <body>{children}</body>
    </html>
  );
}
