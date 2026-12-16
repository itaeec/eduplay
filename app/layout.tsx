import type { Metadata } from "next";
import { Caveat, Fredoka, Nunito } from "next/font/google";
import "./globals.css";

// Rounded, friendly headings (close to the logo's lettering).
const fredoka = Fredoka({
  variable: "--font-display",
  subsets: ["latin"],
});

// Handwritten hero headline, as in the manager's reference.
const caveat = Caveat({
  variable: "--font-hand",
  subsets: ["latin"],
});

const nunito = Nunito({
  variable: "--font-body",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Edu-Play Early Learning Centre | Altona",
  description:
    "New, 30-place long daycare & kindergarten in Altona for children aged 22 months to 5 years. Now taking ESK & Pre-Prep enrolments for 2027.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fredoka.variable} ${caveat.variable} ${nunito.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col font-[family-name:var(--font-body)]">
        {children}
      </body>
    </html>
  );
}
