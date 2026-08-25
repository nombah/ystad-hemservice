"use client";

import { useState } from "react";

type Lang = "sv" | "en";

const copy = {
  sv: {
    nav: ["Tjänster", "Priser", "Så fungerar det", "Om Jurgita", "Kontakt"],
    eyebrow: "Om Jurgita",
    title: "Om mig",
    greeting: "Hej! Jag heter Jurgita och är grundare av Ystad Hemservice.",
    paragraphs: [
      "Jag kommer ursprungligen från Litauen, men i dag bor jag i Ystad – en plats som jag verkligen tycker om. Här uppskattar jag människorna, gemenskapen och den varma känslan i den vackra lilla staden.",
      "Med åtta års erfarenhet av professionell städning i både hem och på kontor har jag lärt mig att ett rent hem skapar mer än bara ordning – det ger lugn, tid och en enklare vardag.",
      "Jag arbetar noggrant och pålitligt och behandlar alltid varje hem med samma omsorg som om det vore mitt eget.",
    ],
    promise: "Jag vill att varje kund ska veta vem som kommer in i hemmet och vilken kvalitet man kan förvänta sig.",
    photo: "Tillfällig bild – ersätts med ett porträtt av Jurgita",
    trust: [["✓", "Tryggt & försäkrat", "Försäkrat företag för din trygghet."], ["♡", "Personlig service", "Ett välbekant ansikte och omsorg i varje detalj."], ["✦", "Noggrant arbete", "Jag ser de små sakerna som gör stor skillnad."]],
    ctaTitle: "Låt mig ta hand om ditt hem",
    ctaText: "Boka städning och få mer tid till det som betyder mest för dig.",
    cta: "Boka din städning",
    rut: "RUT-avdrag hanteras på fakturan",
    footer: "Trygg och personlig städservice i Ystad.",
  },
  en: {
    nav: ["Services", "Prices", "How it works", "About Jurgita", "Contact"],
    eyebrow: "About Jurgita",
    title: "About me",
    greeting: "Hi! I’m Jurgita, founder of Ystad Hemservice.",
    paragraphs: [
      "I am originally from Lithuania, but today I live in Ystad – a place I truly enjoy. I appreciate the people, the community and the welcoming atmosphere of this beautiful small town.",
      "With eight years of professional experience cleaning homes and offices, I have learned that a clean home creates more than order – it brings calm, time and an easier everyday life.",
      "I work carefully and reliably and always treat every home with the same care as if it were my own.",
    ],
    promise: "I want every customer to know who is entering their home and what level of quality to expect.",
    photo: "Temporary image – to be replaced with a portrait of Jurgita",
    trust: [["✓", "Reliable & insured", "A fully insured company for your peace of mind."], ["♡", "Personal service", "A familiar face and consistent care in every detail."], ["✦", "Attention to detail", "I notice the little things that make a big difference."]],
    ctaTitle: "Let me take care of your home",
    ctaText: "Book your cleaning and get more time for the things that matter most.",
    cta: "Book your cleaning",
    rut: "RUT deduction handled on your invoice",
    footer: "Reliable, personal cleaning service in Ystad.",
  },
};

function HomeHeart() {
  return <svg aria-hidden="true" viewBox="0 0 52 52" fill="none"><path className="logo-roof" d="M8 25.5 26 10l18 15.5"/><path className="logo-home" d="M13 23v18h26V23"/><path className="logo-heart" d="M26 36.5s-8-4.6-8-10.1c0-5 6.2-6.6 8-2.8 1.8-3.8 8-2.2 8 2.8 0 5.5-8 10.1-8 10.1Z"/></svg>;
}

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>("sv");
  const t = copy[lang];

  return <main className="about-ref-page">
    <header className="site-header">
      <a className="brand brand-logo" href="/" aria-label="Ystad Hemservice"><img src="/ystad-hemservice-logo-transparent.png" alt="Ystad Hemservice – Rent hemma, mer tid för dig!"/></a>
      <nav aria-label="Main navigation"><a href="/#services">{t.nav[0]}</a><a href="/#prices">{t.nav[1]}</a><a href="/#process">{t.nav[2]}</a><a className="current" href="/om-mig">{t.nav[3]}</a><a href="/#contact">{t.nav[4]}</a></nav>
      <div className="header-actions"><div className="lang" aria-label="Language"><button className={lang==="sv"?"active":""} aria-pressed={lang==="sv"} onClick={()=>setLang("sv")}>SV</button><span aria-hidden="true">/</span><button className={lang==="en"?"active":""} aria-pressed={lang==="en"} onClick={()=>setLang("en")}>EN</button></div><a className="small-cta" href="/#quote">{t.cta}</a></div>
    </header>

    <section className="about-ref-hero">
      <div className="about-ref-copy">
        <p className="about-ref-eyebrow">{t.eyebrow}</p>
        <h1>{t.title}</h1>
        <p className="about-ref-greeting">{t.greeting}</p>
        {t.paragraphs.map((paragraph)=><p key={paragraph}>{paragraph}</p>)}
        <blockquote>{t.promise}</blockquote>
        <div className="about-ref-signature">Jurgita <span>♥</span></div>
      </div>
      <div className="about-ref-visual">
        <div className="about-ref-oval"><img src="/about-jurgita-placeholder.jpg" alt={t.photo}/><span>{t.photo}</span></div>
        <div className="about-ref-leaf leaf-one">⌇</div><div className="about-ref-leaf leaf-two">⌁</div><div className="about-ref-dots">····<br/>·····<br/>····</div>
      </div>
    </section>

    <section className="about-ref-trust" aria-label={lang==="sv"?"Våra löften":"Our promises"}>
      {t.trust.map((item)=><article key={item[1]}><span>{item[0]}</span><div><h2>{item[1]}</h2><p>{item[2]}</p></div></article>)}
    </section>

    <section className="about-ref-cta">
      <div className="about-ref-calendar">▦<small>◷</small></div><div><h2>{t.ctaTitle}</h2><p>{t.ctaText}</p></div><div className="about-ref-cta-action"><a href="/#quote">{t.cta}</a><small>✓ {t.rut}</small></div>
    </section>

    <footer><div className="brand brand-logo footer-logo"><img src="/ystad-hemservice-logo.png" alt="Ystad Hemservice – Rent hemma, mer tid för dig!"/></div><p>{t.footer}</p><div><a href="tel:+46700000000">070-000 00 00</a><a href="mailto:hej@ystadhemservice.se">hej@ystadhemservice.se</a></div><small>© 2026 Ystad Hemservice</small></footer>
  </main>;
}
