
import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://ecommercewithawais.com"),

  title: {
    default: "E-Commerce With Awais | Build & Grow Your Online Business",
    template: "%s | E-Commerce With Awais",
  },

  description:
    "Build and scale your e-commerce business with Awais Sarfraz. Explore Amazon, eBay, Walmart, Shopify, company formation, digital marketing and e-commerce training services.",

  applicationName: "E-Commerce With Awais",

  keywords: [
    "E-Commerce With Awais",
    "Awais Sarfraz",
    "Amazon Seller Services",
    "eBay Services",
    "Walmart Marketplace",
    "Shopify Development",
    "E-Commerce Training",
    "E-Commerce Consultant Pakistan",
  ],

  openGraph: {
    title: "E-Commerce With Awais",
    description:
      "Build, launch and grow your e-commerce business with practical guidance and professional marketplace services.",
    url: "https://ecommercewithawais.com",
    siteName: "E-Commerce With Awais",
    images: [
      {
        url: "/images/founder.png",
        width: 900,
        height: 1100,
        alt: "Awais Sarfraz - E-Commerce With Awais",
      },
    ],
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: "E-Commerce With Awais",
    description:
      "Helping entrepreneurs build, launch and grow successful e-commerce businesses.",
    images: ["/images/founder.png"],
  },

  icons: {
    icon: "/favicon.ico",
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
    <html lang="en">
      <body className="min-h-screen flex flex-col">
        {children}
      </body>
    </html>
  );
}
