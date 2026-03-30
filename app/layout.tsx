import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Docezy — Home Office Compliance Management",
  description:
    "Docezy helps any organisation with a Home Office Sponsor Licence keep their workforce fully compliant — so every inspection is passed with confidence.",
  keywords:
    "Home Office compliance, Sponsor Licence, Right to Work, document management, compliance software",
  openGraph: {
    title: "Docezy — Home Office Compliance Management",
    description:
      "Keep your Sponsor Licence protected. Track every worker's compliance status in real time with full audit trail.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="bg-bg text-text-dark antialiased">{children}</body>
    </html>
  );
}
