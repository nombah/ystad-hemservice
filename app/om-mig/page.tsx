"use client";
/* eslint-disable @next/next/no-html-link-for-pages */

import { useState, type ReactNode } from "react";

type Lang = "sv" | "en";

const copy = {
  sv: {
    nav: ["Tjänster", "Priser", "Så fungerar det", "Om Jurgita", "Kontakt"],
    title: "Om mig",
    portraitAlt: "Jurgita Vesterberg, grundare av Ystad Hemservice",
    sections: [
      <><p>Jag heter <strong>Jurgita Vesterberg</strong>,<br />och är grundare av <strong>Ystad Hemservice</strong>.</p><p>Jag kommer ursprungligen från Litauen, men har bott i Sverige i <strong>8 år</strong> och de senaste <strong>6 åren</strong> – i Ystad. Under den tiden har Ystad blivit mitt hem.</p><p>Jag tycker om stadens lugn, gemenskap och människorna som bor här.</p></>,
      <><p>Jag har <strong>8 års erfarenhet</strong> av städning och vet därför hur mycket tid och energi det krävs för att ta hand om ett hem.</p><p>För mig handlar ett rent hem inte bara om ordning och reda. Det handlar om känslan av att komma hem till något rent och trivsamt, med mindre att tänka på och mer tid för dig själv och din familj.</p></>,
      <><p>Det är därför jag startade <strong>Ystad Hemservice</strong>. Jag vill med min erfarenhet hjälpa invånare i Ystad och omnejd att förenkla vardagen.</p><p>För mig är det viktigt att du som låter mig ta hand om ditt hem kan känna dig trygg och veta att ditt hem blir omhändertaget med noggrannhet och ansvar.</p></>,
      <><p>Städning är mer än bara ett arbete för mig. Jag tycker verkligen om det jag gör, och det bästa betyget jag kan få är en <strong>nöjd kund</strong> som kommer hem till ett rent och trivsamt hem.</p></>,
    ],
    slogan: <>Mindre tid på städning.<strong>Mer tid för dig.</strong></>,
    cta: "Boka din städning",
    footer: "Trygg och personlig städservice i Ystad.",
  },
  en: {
    nav: ["Services", "Prices", "How it works", "About Jurgita", "Contact"],
    title: "About me",
    portraitAlt: "Jurgita Vesterberg, founder of Ystad Hemservice",
    sections: [
      <><p>My name is <strong>Jurgita Vesterberg</strong>,<br />and I am the founder of <strong>Ystad Hemservice</strong>.</p><p>I am originally from Lithuania, but I have lived in Sweden for <strong>8 years</strong>, including the last <strong>6 years</strong> in Ystad. During that time, Ystad has become my home.</p><p>I love the town’s calm, its sense of community and the people who live here.</p></>,
      <><p>I have <strong>8 years of cleaning experience</strong>, so I know how much time and energy it takes to care for a home.</p><p>To me, a clean home is about more than keeping things tidy. It is the feeling of coming home to a fresh, welcoming space—with less to think about and more time for yourself and your family.</p></>,
      <><p>That is why I founded <strong>Ystad Hemservice</strong>. I want to use my experience to make everyday life easier for people in and around Ystad.</p><p>It matters to me that you feel safe inviting me into your home and know it will be cared for with attention and responsibility.</p></>,
      <><p>Cleaning is more than a job to me. I genuinely enjoy what I do, and the best feedback I can receive is a <strong>happy customer</strong> coming home to a clean and comfortable space.</p></>,
    ],
    slogan: <>Less time spent cleaning.<strong>More time for you.</strong></>,
    cta: "Book your cleaning",
    footer: "Reliable, personal cleaning service in Ystad.",
  },
};

function StoryIcon({ index }: { index: number }) {
  const icons = [
    <><circle cx="24" cy="15" r="7"/><path d="M11 42v-5c0-8 5.8-13 13-13s13 5 13 13v5z"/></>,
    <><path d="M6 22 24 6l18 16"/><path d="M10 20v22h28V20"/><path d="M24 35s-7-4-7-9c0-4.7 5.5-6.2 7-2.5 1.5-3.7 7-2.2 7 2.5 0 5-7 9-7 9Z"/></>,
    <><path d="M10 40c12-9 20-20 27-34"/><path d="M18 31c-7 0-10-4-10-9 6-1 11 1 12 7M25 23c-2-6 1-11 6-13 3 6 1 11-5 15M31 16c1-6 5-9 10-9 0 6-3 10-9 11M14 36c-6 1-10-2-12-7 6-2 11 0 13 5"/></>,
    <><path d="M24 41S7 31 7 18.5C7 7 20 5 24 14 28 5 41 7 41 18.5 41 31 24 41 24 41Z"/></>,
  ];
  return <span className="about-story-icon" aria-hidden="true"><svg viewBox="0 0 48 48">{icons[index]}</svg></span>;
}

function LeafDivider() {
  return <div className="about-leaf-divider" aria-hidden="true"><span/><svg viewBox="0 0 28 28"><path d="M7 22C8 11 14 5 23 4c0 10-5 17-16 18Z"/><path d="M8 21 21 7"/></svg><span/></div>;
}

function StoryBlock({ index, children }: { index: number; children: ReactNode }) {
  return <article className="about-story-block"><StoryIcon index={index}/><div className="about-story-text">{children}{index < 3 && <LeafDivider/>}</div></article>;
}

export default function AboutPage() {
  const [lang, setLang] = useState<Lang>("sv");
  const t = copy[lang];

  return <main className="about-ref-page">
    <header className="site-header">
      <a className="brand brand-logo" href="/" aria-label="Ystad Hemservice"><img src="/ystad-hemservice-logo-transparent.png" alt="Ystad Hemservice – Rent hemma, mer tid för dig!"/></a>
      <nav aria-label="Main navigation"><a href="/#services">{t.nav[0]}</a><a href="/#prices">{t.nav[1]}</a><a href="/#process">{t.nav[2]}</a><a className="current" href="/om-mig">{t.nav[3]}</a><a href="/#contact">{t.nav[4]}</a></nav>
      <div className="header-actions"><div className="lang" aria-label="Language"><button className={lang === "sv" ? "active" : ""} aria-pressed={lang === "sv"} onClick={() => setLang("sv")}>SV</button><span aria-hidden="true">/</span><button className={lang === "en" ? "active" : ""} aria-pressed={lang === "en"} onClick={() => setLang("en")}>EN</button></div><a className="small-cta" href="/#quote">{t.cta}</a></div>
    </header>

    <section className="about-profile-section" aria-labelledby="about-title">
      <svg className="about-corner-branch" viewBox="0 0 320 190" aria-hidden="true"><path d="M317 4C241 45 197 95 151 188"/><path d="M261 41c-32 1-49-12-57-31 29-8 51 1 60 27M232 68c-29 7-49-1-61-18 25-13 49-8 64 14M202 99c-27 12-49 8-64-7 22-17 47-17 66 2M178 130c-22 15-44 15-61 4 17-19 39-23 61-9M285 24c-5-25 4-42 22-52 10 23 4 43-17 56M262 55c0-26 13-42 33-48 5 25-5 43-29 52M235 87c4-25 19-39 39-42 1 25-11 42-36 47"/></svg>
      <div className="about-profile-grid">
        <div className="about-profile-copy">
          <div className="about-sparkles" aria-hidden="true">✦ <small>✦</small></div>
          <h1 id="about-title">{t.title}</h1>
          <div className="about-title-mark" aria-hidden="true"><span/>♡<span/></div>
          <div className="about-story-list">{t.sections.map((section, index) => <StoryBlock index={index} key={index}>{section}</StoryBlock>)}</div>
        </div>

        <figure className="about-profile-photo"><img src="/jurgita-portrait.png" alt={t.portraitAlt}/></figure>

        <div className="about-profile-slogan">
          <svg viewBox="0 0 58 72" aria-hidden="true"><path d="M9 67C24 49 32 29 42 5"/><path d="M19 52C8 51 3 44 4 35c11 0 18 6 18 15M29 37c-4-10 0-18 8-23 6 9 3 18-6 24M37 21C38 11 44 5 53 4c1 10-4 17-14 20M13 62C4 61 0 56 1 48c9 0 15 5 15 12"/></svg>
          <div>{t.slogan}</div>
        </div>
      </div>
    </section>

    <footer><div className="brand brand-logo footer-logo"><img src="/ystad-hemservice-logo.png" alt="Ystad Hemservice – Rent hemma, mer tid för dig!"/></div><p>{t.footer}</p><div><a href="tel:+46700000000">070-000 00 00</a><a href="mailto:hej@ystadhemservice.se">hej@ystadhemservice.se</a></div><small>© 2026 Ystad Hemservice</small></footer>
  </main>;
}
