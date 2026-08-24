import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Om Jurgita Vesterberg | Ystad Hemservice",
  description: "Lär känna Jurgita Vesterberg, grundare av Ystad Hemservice, med åtta års erfarenhet av städning i hem och på kontor.",
  openGraph: {
    title: "Om Jurgita Vesterberg | Ystad Hemservice",
    description: "Människan bakom Ystad Hemservice och hennes berättelse.",
    type: "website",
    images: [],
  },
  twitter: {
    card: "summary",
    title: "Om Jurgita Vesterberg | Ystad Hemservice",
    description: "Människan bakom Ystad Hemservice och hennes berättelse.",
    images: [],
  },
};

export default function AboutLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return children;
}
