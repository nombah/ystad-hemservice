import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title:"Ystad Hemservice | Hemstädning, kontorsstädning & Airbnb",
  description:"Trygg städservice i Ystad. Introduktionspris 199 kr/timme vid första städtillfället, efter RUT.",
  openGraph:{title:"Ystad Hemservice",description:"Trygg städning. Enklare vardag.",type:"website",images:["/og.png"]},
  twitter:{card:"summary_large_image",title:"Ystad Hemservice",description:"Trygg städning. Enklare vardag.",images:["/og.png"]},
  icons:{icon:"/favicon.svg",shortcut:"/favicon.svg"}
};
export default function RootLayout({children}:Readonly<{children:React.ReactNode}>){return <html lang="sv"><body>{children}</body></html>}
