import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "BMW i7 | Redefining Electric Luxury",
  description: "Experience the future of luxury driving with the BMW i7. Electric performance, unparalleled comfort, and visionary technology in one masterpiece.",
  keywords: "BMW, i7, electric, luxury, sedan, performance, technology",
  openGraph: {
    title: "BMW i7 | Redefining Electric Luxury",
    description: "Experience the future of luxury driving with the BMW i7.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body>
        <div className="grain-overlay" />
        {children}
      </body>
    </html>
  );
}
