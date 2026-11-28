import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import "./globals.css";

const figtree = localFont({
  src: "../../public/sites/cherry-blossom/fonts/figtree-latin.woff2",
  variable: "--font-figtree",
  weight: "400 700",
  display: "swap",
});

const fraunces = localFont({
  src: "../../public/sites/cherry-blossom/fonts/fraunces-latin.woff2",
  variable: "--font-fraunces",
  weight: "500 700",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://cherry-blossom-single.vercel.app"),
  title: "Cherry Blossom Light – 72 LEDs with Remote | Gadget Bazar",
  description:
    "A bendable LED cherry blossom branch with 72 soft pink lights, 8 effects and a remote. Free delivery and cash on delivery anywhere in Pakistan.",
  openGraph: {
    title: "Cherry Blossom Light – 72 LEDs with Remote | Gadget Bazar",
    description:
      "72 pink LED blossoms, 8 effects and a remote. Mounts without drilling. Pay cash when it arrives.",
    images: ["/sites/cherry-blossom/images/image-01.jpg"],
    type: "website",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${figtree.variable} ${fraunces.variable} h-full antialiased`}
    >
      <body className="min-h-full">{children}</body>
    </html>
  );
}
