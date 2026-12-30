import type { Metadata } from "next";
import { Familjen_Grotesk, Literata } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";

const heading = Familjen_Grotesk({ variable: "--heading", subsets: ["latin"] });
const reading = Literata({
  variable: "--reading",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

export const metadata: Metadata = {
  title: "ch40x?blogs=True",
  description:
    "One path ends in brilliance. The other in silence. Until then, here is a blog.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${heading.variable} ${reading.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
