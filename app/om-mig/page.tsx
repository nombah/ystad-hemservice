"use client";

import { useState } from "react";

type Lang = "sv" | "en";

const copy = {
  sv: {
    nav: ["Tjänster", "Priser", "Så fungerar det", "Om mig", "Kontakt"],
    eyebrow: "Människan bakom Ystad Hemservice",
    title: "Hej, jag heter\nJurgita Vesterberg",
    lead: "Jag grundade Ystad Hemservice för att ge människor mer tid till familjen, fritiden och det som betyder mest.",
    paragraphs: [
      "Jag kommer ursprungligen från Litauen, men i dag bor jag i Ystad – en plats som jag verkligen tycker om. Här uppskattar jag människorna, gemenskapen och den varma känslan i den vackra lilla staden.",
      "För mig är städning mer än bara ett arbete. Det är något jag verkligen trivs med, nästan som en hobby. Den största belöningen är kundernas uppskattning och leenden när ett uppdrag är färdigt.",
      "Jag har åtta års erfarenhet av städning i både hem och på kontor. Åren har gått fort eftersom jag har haft ett arbete som jag tycker om och där varje kund och varje miljö är unik.",
      "Det är viktigt för mig att vara lyhörd. Jag lyssnar noggrant på kundernas önskemål, synpunkter och behov. Om något inte har blivit som kunden tänkt sig vill jag veta det, så att jag kan rätta till det direkt. Ett gott resultat bygger på förtroende, tydlig kommunikation och omtanke om detaljerna.",
    ],
    quote: "Ett rent hem ger mer plats för livet.",
    closing: "Nu ser jag fram emot att lära känna fler människor i och omkring Ystad och fortsätta den här resan tillsammans med nya kunder.",
    cta: "Be om en kostnadsfri offert",
    back: "Tillbaka till startsidan",
    photo: "Tillfällig bild – ersätts med ett porträtt av Jurgita",
  },
  en: {
    nav: ["Services", "Prices", "How it works", "About me", "Contact"],
    eyebrow: "The person behind Ystad Hemservice",
    title: "Hello, I’m\nJurgita Vesterberg",
    lead: "I founded Ystad Hemservice to give people more time for family, leisure and the things that matter most.",
    paragraphs: [
      "I am originally from Lithuania, but today I live in Ystad – a place I truly enjoy. I appreciate the people, the sense of community and the welcoming atmosphere of this beautiful small town.",
      "For me, cleaning is more than a job. It is something I genuinely enjoy, almost like a hobby. The greatest reward is the appreciation and smiles of my customers when an assignment is complete.",
      "I have eight years of experience cleaning both homes and offices. The years have passed quickly because I enjoy my work, and every customer and every space is unique.",
      "Listening is very important to me. I pay close attention to each customer’s wishes, feedback and needs. If something is not as expected, I want to know so I can correct it immediately. A good result is built on trust, clear communication and care for the details.",
    ],
    quote: "A clean home creates more room for life.",
    closing: "I look forward to meeting more people in and around Ystad and continuing this journey together with new customers.",
    cta: "Request a free quote",
    back: "Back to the home page",
    photo: "Temporary image – to be replaced with a portrait of Jurgita",
  },
};

function HomeHeart() {
  return <svg aria-hidden="true" viewBox="0 0 52 52" fill="none"><path className="logo-roof" d="M8 25.5 26 10l18 15.5"/><path className="logo-home" d="M13 23v18h26V23"/><path className="logo-heart" d="M26 36.5s-8-4.6-8-10.1c0-5 6.2-6.6 8-2.8 1.8-3.8 8-2.2 8 2.8 0 5.5-8 10.1-8 10.1Z"/></svg>;
}

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>("sv");
  const t = copy[lang];

  return <main className="about-page">
    <header className="site-header about-header">
      <a className="brand" href="/" aria-label="Ystad Hemservice"><span className="brand-mark"><HomeHeart/></span><span className="brand-name">Ystad<b>Hemservice</b><small>Rent hemma. Lugn i vardagen.</small></span></a>
      <nav aria-label="Main navigation"><a href="/#services">{t.nav[0]}</a><a href="/#prices">{t.nav[1]}</a><a href="/#process">{t.nav[2]}</a><a className="current" href="/om-mig">{t.nav[3]}</a><a href="/#contact">{t.nav[4]}</a></nav>
      <div className="header-actions"><div className="lang" aria-label="Language"><button className={lang==="sv"?"active":""} onClick={()=>setLang("sv")}>SV</button><span>/</span><button className={lang==="en"?"active":""} onClick={()=>setLang("en")}>EN</button></div><a className="small-cta" href="/#quote">{t.cta}</a></div>
    </header>
    <section className="about-hero">
      <div className="about-portrait"><img src="/about-jurgita-placeholder.jpg" alt={t.photo}/><span>{t.photo}</span></div>
      <div className="about-intro"><p className="eyebrow"><span/>{t.eyebrow}</p><h1>{t.title.split("\n").map((line, i)=><span key={line}>{line}{i===0&&<br/>}</span>)}</h1><p>{t.lead}</p><div className="experience"><strong>8</strong><span>{lang==="sv"?<>års erfarenhet av<br/>hem- och kontorsstädning</>:<>years of experience in<br/>home and office cleaning</>}</span></div></div>
    </section>
    <section className="about-story section">
      <div className="story-label"><span>J.V.</span><p>Ystad<br/>Sverige</p></div>
      <div className="story-copy">{t.paragraphs.slice(0,2).map(p=><p key={p}>{p}</p>)}<blockquote>{t.quote}</blockquote>{t.paragraphs.slice(2).map(p=><p key={p}>{p}</p>)}<p className="closing">{t.closing}</p><a className="primary about-cta" href="/#quote">{t.cta}<span>→</span></a><a className="back-link" href="/">← {t.back}</a></div>
    </section>
    <footer><div className="brand"><span className="brand-mark"><HomeHeart/></span><span className="brand-name">Ystad<b>Hemservice</b></span></div><p>{lang==="sv"?"Trygg och personlig städservice i Ystad.":"Reliable, personal cleaning service in Ystad."}</p><div><a href="tel:+46700000000">070-000 00 00</a><a href="mailto:hej@ystadhemservice.se">hej@ystadhemservice.se</a></div><small>© 2026 Ystad Hemservice</small></footer>
  </main>;
}
