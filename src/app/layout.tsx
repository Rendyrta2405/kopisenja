import type { Metadata } from "next";
import { Inter, Cormorant_Garamond } from "next/font/google";
import "@fortawesome/fontawesome-free/css/all.min.css";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import PostHogProvider from "@/components/posthog-provider";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

// Metadata lengkap untuk SEO
export const metadata: Metadata = {
  metadataBase: new URL("https://kopisenja.vercel.app"),
  alternates: {
    canonical: "/",
  },
  // Basic SEO
  title: {
    default: "Kopi Senja | Specialty Coffee Shop Jakarta",
    template: "%s | Kopi Senja",
  },
  description:
    "Kopi Senja adalah specialty coffee shop di Jakarta yang menyajikan kopi single origin dari petani lokal Indonesia. Nikmati suasana hangat dengan kopi berkualitas sejak 2019.",
  keywords: [
    "coffee shop jakarta",
    "specialty coffee",
    "kopi senja",
    "single origin coffee",
    "coffee shop jakarta selatan",
    "best coffee jakarta",
    "manual brew jakarta",
  ],
  authors: [{ name: "Kopi Senja Team" }],
  creator: "Kopi Senja",
  publisher: "Kopi Senja",
  
  // Open Graph (untuk sharing di social media)
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: "https://kopisenja.vercel.app",
    siteName: "Kopi Senja",
    title: "Kopi Senja | Specialty Coffee Shop Jakarta",
    description:
      "Nikmati setiap tetes senja dengan kopi berkualitas dari petani lokal Indonesia.",
    images: [
      {
        url: "/kopi-senja-hero.webp",
        width: 1200,
        height: 630,
        alt: "Kopi Senja - Specialty Coffee Shop",
      },
    ],
  },

  // Twitter Card
  twitter: {
    card: "summary_large_image",
    title: "Kopi Senja | Specialty Coffee Shop Jakarta",
    description: "Nikmati setiap tetes senja dengan kopi berkualitas.",
    images: ["/kopi-senja-hero.webp"],
  },

  // Robots
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },

  // Icons
  icons: {
    icon: "./favicon.ico",
    shortcut: "/favicon-16x16.png",
    apple: "/apple-touch-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" suppressHydrationWarning>
      <head>
        {/* Preconnect ke domain eksternal untuk performa */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
         <link rel="icon" href="./42760.png" />
      </head>
      <body
        className={`${cormorant.variable} ${inter.variable} antialiased bg-senja-cream text-senja-brown dark:bg-senja-brown dark:text-senja-cream transition-colors duration-500`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
           <PostHogProvider>
             {children}
           </PostHogProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}