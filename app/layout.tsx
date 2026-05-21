import type { Metadata, Viewport } from "next";
import { Albert_Sans } from "next/font/google";
import "./globals.css";

const albert = Albert_Sans({
  variable: "--font-albert",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Zape — Links",
  description:
    "Energia & Crescimento. Tudo o que você precisa pra subir mais um degrau.",
  openGraph: {
    title: "Zape — Links",
    description:
      "Energia & Crescimento. Tudo o que você precisa pra subir mais um degrau.",
    type: "website",
  },
};

export const viewport: Viewport = {
  themeColor: "#000000",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="pt-BR">
      <body className={`${albert.variable} antialiased`}>{children}</body>
    </html>
  );
}
