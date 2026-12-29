import type { Metadata } from "next";
import { Montserrat } from "next/font/google";
import "./globals.css";
import "katex/dist/katex.min.css";

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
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
    <html lang="en" className={`dark ${montserrat.variable}`}>
      <body className="antialiased">{children}</body>
    </html>
  );
}
