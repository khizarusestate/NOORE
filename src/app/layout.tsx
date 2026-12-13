import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "NOORÉ — Elegance in Every Thread",
  description: "Discover thoughtfully curated Pakistani womenswear by NOORÉ. Timeless silhouettes, considered details, effortless elegance.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
