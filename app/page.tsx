"use client";

import { FormEvent, useState } from "react";

type Lang = "sv" | "en";
type Dictionary = {
  nav: string[]; label: string; title: string; intro: string; cta: string; prices: string;
  assurances: string[]; servicesEyebrow: string; servicesTitle: string; services: string[][];
  priceEyebrow: string; priceTitle: string; priceIntro: string; afterRut: string; exVat: string;
  home: string; homeRows: string[][]; office: string; officeRows: string[][]; airbnb: string; airbnbRows: string[][]; priceNote: string;
  stepsEyebrow: string; stepsTitle: string; steps: string[][]; quoteEyebrow: string; quoteTitle: string; quoteIntro: string;
  labels: string[]; opts: string[]; frequency: string[]; send: string; sent: string; contact: string; open: string; footer: string;
};

const sv: Dictionary = {
  nav:["Tjänster","Priser","Så fungerar det","Kontakt"], label:"Lokal städhjälp i Ystad och Svarte", title:"Ett rent hem.\nMer tid för dig.",
  intro:"Trygg och personlig städning för hem, kontor och semesterboenden — alltid utan bindningstid.", cta:"Få en kostnadsfri offert", prices:"Se priser",
  assurances:["Försäkrat företag","RUT direkt på fakturan","Samma städare när det går"], servicesEyebrow:"Vad vi hjälper dig med", servicesTitle:"Städning som passar din vardag",
  services:[["Hemstädning","Regelbunden eller enstaka städning av kök, badrum, sovrum och gemensamma ytor."],["Kontorsstädning","Pålitlig städning för mindre kontor i Ystad, anpassad efter era tider och lokaler."],["Airbnb-städning","Snabbt och noggrant gästbyte med bäddning, ytkontroll och påfyllning efter önskemål."]],
  priceEyebrow:"Tydliga priser", priceTitle:"Enkelt att veta vad det kostar", priceIntro:"Introduktionspriser för uppdrag inom Ystad. Inga abonnemang eller bindningstider.", afterRut:"efter RUT, inkl. moms", exVat:"exkl. moms",
  home:"Hemstädning", homeRows:[["Varje vecka","249 kr/tim"],["Varannan vecka","269 kr/tim"],["Var fjärde vecka","289 kr/tim"],["Enstaka tillfälle","319 kr/tim"]], office:"Kontorsstädning", officeRows:[["Vardagar 07–17","385 kr/tim"],["Kväll eller helg","från 445 kr/tim"]], airbnb:"Airbnb-städning", airbnbRows:[["Upp till 49 m²","från 699 kr"],["50–89 m²","från 899 kr"],["90–130 m²","från 1 199 kr"],["Linnebyte","+149 kr/säng"]],
  priceNote:"Minsta bokning för timpris är 2 timmar. Slutligt pris bekräftas alltid före bokning och kan justeras efter bostadens skick och omfattning. RUT gäller endast godkänt hushållsarbete och om du har avdrag kvar.",
  stepsEyebrow:"Smidigt från start", stepsTitle:"Så fungerar det", steps:[["01","Skicka en förfrågan","Berätta vad du vill ha hjälp med, storlek och önskat datum."],["02","Få ett tydligt pris","Du får svar med upplägg och pris innan du bestämmer dig."],["03","Vi gör rent","Vi kommer på avtalad tid och lämnar det fräscht och välstädat."]],
  quoteEyebrow:"Kostnadsfri offert", quoteTitle:"Berätta vad du behöver hjälp med", quoteIntro:"Fyll i formuläret så återkommer vi med ett prisförslag. Du förbinder dig inte till något.", labels:["Namn","Telefon","E-post","Adress i Ystad","Typ av städning","Bostadens/lokalens storlek","Önskat datum","Hur ofta?","Meddelande"], opts:["Välj tjänst","Hemstädning","Kontorsstädning","Airbnb-städning"], frequency:["Välj","En gång","Varje vecka","Varannan vecka","Var fjärde vecka"], send:"Skicka förfrågan", sent:"Tack! Din förfrågan är registrerad. Vi återkommer så snart vi kan.", contact:"Kontakt", open:"Måndag–fredag · 08:00–17:00", footer:"Trygg och personlig städservice i Ystad."
};

const en: Dictionary = {
  nav:["Services","Prices","How it works","Contact"], label:"Local cleaning help in Ystad and Svarte", title:"A cleaner space.\nMore time for you.", intro:"Reliable, personal cleaning for homes, offices and holiday rentals — with no binding contract.", cta:"Get a free quote", prices:"View prices",
  assurances:["Fully insured","RUT handled on your invoice","The same cleaner when possible"], servicesEyebrow:"How we can help", servicesTitle:"Cleaning that fits your routine", services:[["Home cleaning","Regular or one-time cleaning of kitchens, bathrooms, bedrooms and shared spaces."],["Office cleaning","Reliable cleaning for smaller Ystad offices, adapted to your hours and premises."],["Airbnb cleaning","Fast, thorough turnovers with bed-making, final checks and restocking on request."]],
  priceEyebrow:"Clear pricing", priceTitle:"Know what your cleaning costs", priceIntro:"Introductory prices for jobs within Ystad. No subscription or binding period.", afterRut:"after RUT, VAT included", exVat:"excluding VAT", home:"Home cleaning", homeRows:[["Every week","SEK 249/hour"],["Every other week","SEK 269/hour"],["Every four weeks","SEK 289/hour"],["One-time cleaning","SEK 319/hour"]], office:"Office cleaning", officeRows:[["Weekdays 07:00–17:00","SEK 385/hour"],["Evening or weekend","from SEK 445/hour"]], airbnb:"Airbnb cleaning", airbnbRows:[["Up to 49 m²","from SEK 699"],["50–89 m²","from SEK 899"],["90–130 m²","from SEK 1,199"],["Linen change","+SEK 149/bed"]], priceNote:"Hourly bookings have a two-hour minimum. We always confirm the final price before booking; it may vary with condition and scope. RUT applies only to eligible household work and available tax allowance.",
  stepsEyebrow:"Easy from the start", stepsTitle:"How it works", steps:[["01","Send a request","Tell us the service, size, preferred date and frequency."],["02","Get a clear price","We send a suggested plan and price before you decide."],["03","We make it shine","We arrive as agreed and leave the space fresh and clean."]], quoteEyebrow:"Free quote", quoteTitle:"Tell us what you need", quoteIntro:"Complete the form and we will reply with a price proposal. There is no commitment.", labels:["Name","Phone","Email","Ystad address","Cleaning service","Home/premises size","Preferred date","How often?","Message"], opts:["Choose a service","Home cleaning","Office cleaning","Airbnb cleaning"], frequency:["Choose","Once","Every week","Every other week","Every four weeks"], send:"Send request", sent:"Thank you! Your request has been registered. We will get back to you shortly.", contact:"Contact", open:"Monday–Friday · 08:00–17:00", footer:"Reliable, personal cleaning service in Ystad."
};

function Sparkle({ className="" }: { className?: string }) { return <svg aria-hidden="true" className={className} viewBox="0 0 24 24" fill="none"><path d="M12 1c.4 6.2 4.8 10.6 11 11-6.2.4-10.6 4.8-11 11C11.6 16.8 7.2 12.4 1 12 7.2 11.6 11.6 7.2 12 1Z" fill="currentColor"/></svg>; }
function HomeHeart() { return <svg aria-hidden="true" viewBox="0 0 52 52" fill="none"><path className="logo-roof" d="M8 25.5 26 10l18 15.5"/><path className="logo-home" d="M13 23v18h26V23"/><path className="logo-heart" d="M26 36.5s-8-4.6-8-10.1c0-5 6.2-6.6 8-2.8 1.8-3.8 8-2.2 8 2.8 0 5.5-8 10.1-8 10.1Z"/></svg>; }

export default function Home() {
  const [lang,setLang]=useState<Lang>("sv"); const [sent,setSent]=useState(false); const [sending,setSending]=useState(false); const [formError,setFormError]=useState(""); const t=lang==="sv"?sv:en;
  const submit=async(event:FormEvent<HTMLFormElement>)=>{
    event.preventDefault();
    const form=event.currentTarget;
    setSending(true);
    setFormError("");
    try {
      const response=await fetch("/api/contact",{method:"POST",body:new FormData(form)});
      const result=await response.json().catch(()=>null) as {error?:string}|null;
      if(!response.ok) throw new Error(result?.error||"request_failed");
      form.reset();
      setSent(true);
    } catch {
      setFormError(lang==="sv"?"Förfrågan kunde inte skickas just nu. Försök igen eller mejla hej@ystadhemservice.se.":"Your request could not be sent right now. Please try again or email hej@ystadhemservice.se.");
    } finally {
      setSending(false);
    }
  };
  return <main>
    <header className="site-header"><a className="brand brand-logo" href="#top" aria-label="Ystad Hemservice"><img src="/ystad-hemservice-logo-transparent.png" alt="Ystad Hemservice – Rent hemma, mer tid för dig!"/></a><nav aria-label="Main navigation"><a href="#services">{t.nav[0]}</a><a href="#prices">{t.nav[1]}</a><a href="#process">{t.nav[2]}</a><a href="/om-mig">{lang==="sv"?"Om mig":"About me"}</a><a href="#contact">{t.nav[3]}</a></nav><div className="header-actions"><div className="lang" aria-label="Language"><button className={lang==="sv"?"active":""} aria-pressed={lang==="sv"} onClick={()=>setLang("sv")}>SV</button><span aria-hidden="true">/</span><button className={lang==="en"?"active":""} aria-pressed={lang==="en"} onClick={()=>setLang("en")}>EN</button></div><a className="small-cta" href="#quote">{t.cta}</a></div></header>
    <section className="hero" id="top"><div className="hero-photo" aria-hidden="true"/><div className="hero-overlay"/><div className="hero-content"><p className="eyebrow light"><span/>{t.label}</p><h1>{t.title.split("\n").map((line,i)=><span key={line}>{line}{i===0&&<br/>}</span>)}</h1><p className="hero-copy">{t.intro}</p><div className="hero-buttons"><a className="primary" href="#quote">{t.cta}<span>→</span></a><a className="secondary" href="#prices">{t.prices}</a></div><div className="trust-row">{t.assurances.map(item=><span key={item}><i>✓</i>{item}</span>)}</div></div></section>
    <section className="campaign" aria-label={lang==="sv"?"Lanseringserbjudande":"Launch offer"}><div className="campaign-inner"><div className="campaign-badge" aria-hidden="true"><small>{lang==="sv"?"PREMIÄR":"LAUNCH"}</small><strong>199</strong><span>{lang==="sv"?"KR / TIM":"SEK / HOUR"}</span></div><div className="campaign-copy"><p>{lang==="sv"?"Lanseringserbjudande":"Launch offer"}</p><h2><strong>199 kr</strong> / {lang==="sv"?"timme vid första städtillfället":"hour on your first cleaning"}</h2><small>{lang==="sv"?"Gäller nya privatkunder under våra tre första månader · efter RUT · minst 2 timmar · en gång per hushåll":"For new private customers during our first three months · after RUT · two-hour minimum · once per household"}</small></div><a href="#quote">{lang==="sv"?"Boka introduktionspris":"Book the intro price"}<span aria-hidden="true">→</span></a></div></section>
    <ServiceShowcase lang={lang}/>
    <section className="price-section" id="prices"><div className="section price-inner"><p className="eyebrow light"><span/>{t.priceEyebrow}</p><div className="price-head"><h2>{t.priceTitle}</h2><p>{t.priceIntro}</p></div><div className="price-grid"><PriceCard title={t.home} note={t.afterRut} rows={t.homeRows} featured lang={lang}/><PriceCard title={t.office} note={t.exVat} rows={t.officeRows} lang={lang}/><PriceCard title={t.airbnb} note={t.afterRut} rows={t.airbnbRows} lang={lang}/></div><p className="price-note">* {t.priceNote}</p></div></section>
    <section className="section process" id="process"><p className="eyebrow"><span/>{t.stepsEyebrow}</p><h2>{t.stepsTitle}</h2><div className="steps">{t.steps.map((step)=><article key={step[0]}><span>{step[0]}</span><div className="step-line"/><h3>{step[1]}</h3><p>{step[2]}</p></article>)}</div></section>
    <section className="quote-section" id="quote"><div className="section quote-wrap"><div className="quote-copy"><p className="eyebrow"><span/>{t.quoteEyebrow}</p><h2>{t.quoteTitle}</h2><p>{t.quoteIntro}</p><div className="contact-card"><p className="contact-card__title">{t.contact}</p><div className="contact-card__details"><a className="contact-card__item" href="tel:+46700000000" aria-label={`${lang==="sv"?"Ring":"Call"} 070-000 00 00`}><span className="contact-card__icon" aria-hidden="true">☎</span><span><small>{lang==="sv"?"Telefon":"Phone"}</small><strong>070-000 00 00</strong></span></a><a className="contact-card__item" href="mailto:hej@ystadhemservice.se"><span className="contact-card__icon" aria-hidden="true">@</span><span><small>{lang==="sv"?"E-post":"Email"}</small><strong>hej@ystadhemservice.se</strong></span></a><div className="contact-card__item"><span className="contact-card__icon" aria-hidden="true">◷</span><span><small>{lang==="sv"?"Öppettider":"Opening hours"}</small><strong>{t.open}</strong></span></div></div></div></div><form onSubmit={submit} aria-label={t.quoteTitle}>{sent?<div className="success"><Sparkle/><h3>{lang==="sv"?"Förfrågan mottagen":"Request received"}</h3><p>{t.sent}</p><button type="button" onClick={()=>setSent(false)}>{lang==="sv"?"Skicka en till":"Send another"}</button></div>:<><div className="two"><Field name="name" label={t.labels[0]} autoComplete="name" required/><Field name="phone" label={t.labels[1]} type="tel" autoComplete="tel" required/></div><div className="two"><Field name="email" label={t.labels[2]} type="email" autoComplete="email" required/><Field name="address" label={t.labels[3]} autoComplete="street-address" required/></div><div className="two"><label>{t.labels[4]}<select name="service" required defaultValue=""><option value="" disabled>{t.opts[0]}</option>{t.opts.slice(1).map(o=><option key={o}>{o}</option>)}</select></label><Field name="size" label={t.labels[5]} placeholder="m²" required/></div><div className="two"><Field name="date" label={t.labels[6]} type="date" required/><label>{t.labels[7]}<select name="frequency" required defaultValue=""><option value="" disabled>{t.frequency[0]}</option>{t.frequency.slice(1).map(o=><option key={o}>{o}</option>)}</select></label></div><label>{t.labels[8]}<textarea name="message" rows={4} maxLength={3000}/></label><label className="form-trap" aria-hidden="true">Website<input name="website" tabIndex={-1} autoComplete="off"/></label><label className="privacy"><input name="consent" type="checkbox" required/>{lang==="sv"?"Jag godkänner att Ystad Hemservice kontaktar mig om min förfrågan.":"I agree that Ystad Hemservice may contact me about my request."}</label>{formError&&<p className="form-error" role="alert">{formError}</p>}<button className="submit" type="submit" disabled={sending}>{sending?(lang==="sv"?"Skickar…":"Sending…"):t.send}<span>→</span></button></>}</form></div></section>
    <footer id="contact"><div className="brand brand-logo footer-logo"><img src="/ystad-hemservice-logo.png" alt="Ystad Hemservice – Rent hemma, mer tid för dig!"/></div><p>{t.footer}</p><div><a href="tel:+46700000000">070-000 00 00</a><a href="mailto:hej@ystadhemservice.se">hej@ystadhemservice.se</a></div><small>© 2026 Ystad Hemservice</small></footer>
  </main>;
}

function PriceCard({title,note,rows,featured=false,lang}:{title:string;note:string;rows:string[][];featured?:boolean;lang:Lang}){return <article className={`price-card ${featured?"featured":""}`}>{featured&&<span className="popular">{lang==="sv"?"Populärast":"Popular"}</span>}<h3>{title}</h3><p>{note}</p><div>{rows.map(row=><dl key={row[0]}><dt>{row[0]}</dt><dd>{row[1]}</dd></dl>)}</div><a href="#quote">{lang==="sv"?"Boka":"Book"}<span>→</span></a></article>}
function Field({name,label,type="text",required=false,placeholder,autoComplete}:{name:string;label:string;type?:string;required?:boolean;placeholder?:string;autoComplete?:string}){return <label>{label}<input name={name} type={type} required={required} placeholder={placeholder} autoComplete={autoComplete}/></label>}

const serviceDetails = {
  sv: {
    eyebrow:"Städning på dina villkor", title:"Hotellkänsla hemma – precis som du vill ha den", intro:"Utgå från trygg hemstädning och välj sedan de tillval som ger just dig den där nybäddade, omhändertagna känslan.", local:"Ystad · personlig service", quote:"Få en kostnadsfri offert",
    primaryLabel:"Grunden i din städning", primaryTitle:"Flexibel hemstädning", primaryText:"Inga stela paket. Vi anpassar varje besök efter ditt hem, din vardag och vad som skulle göra mest skillnad just nu.",
    promiseTitle:"Hotellkänsla, hemma hos dig", promiseText:"Rent, nybäddat och omhändertaget – utan att du behöver ordna allt själv.", visualStatement:"Hotellkänsla. Hemma hos dig.", visualTag:"Flexibelt · personligt", visualAlt:"Nystädat sovrum med nybäddad säng i varm skandinavisk stil", addonKicker:"Bygg din egen service",
    included:["Kök & badrum","Dammsugning & golv","Dammtorkning & ytor","Bäddning vid önskemål"],
    addonTitle:"Välj till det som gör vardagen lyxigare", addonIntro:"Du väljer från gång till gång. Tvätt, rena lakan, ångade plagg eller något helt annat – vi är flexibla.",
    addons:[["shirt","Tvätt & klädvård","Tvättmaskin och torktumlare"],["bed","Byte av sängkläder","Vi bäddar rent och fint"],["steam","Ångning av kläder","Skonsam hjälp med plaggen"],["oven","Ugnsrengöring","Noggrant rengjord invändigt"],["spray","Extra noggrann städning","När hemmet behöver lite mer"],["plus","Andra önskemål?","Fråga oss – vi är flexibla"]],
    otherTitle:"Vi hjälper även med", otherServices:[["cabin","Sommarhus","Städning före, under eller efter vistelsen."],["office","Kontor","En ren och trivsam arbetsmiljö."],["camper","Husbil & husvagn","Invändig städning inför nästa äventyr."],["stairs","Trappstädning","För BRF, fastighetsägare och flerbostadshus."]]
  },
  en: {
    eyebrow:"Cleaning on your terms", title:"Hotel feeling at home – exactly your way", intro:"Start with reliable home cleaning, then choose the add-ons that create that freshly made, cared-for feeling for you.", local:"Ystad · personal service", quote:"Request a free quote",
    primaryLabel:"The foundation of your service", primaryTitle:"Flexible home cleaning", primaryText:"No rigid packages. Every visit is adapted to your home, your routine and what would make the biggest difference right now.",
    promiseTitle:"Hotel feeling, in your own home", promiseText:"Clean, freshly made and cared for – without having to arrange everything yourself.", visualStatement:"Hotel feeling. At home.", visualTag:"Flexible · personal", visualAlt:"Freshly cleaned bedroom with crisp linen in a warm Scandinavian style", addonKicker:"Build your own service",
    included:["Kitchen & bathroom","Vacuuming & floors","Dusting & surfaces","Bed-making on request"],
    addonTitle:"Add the touches that make everyday life feel special", addonIntro:"Choose from visit to visit. Laundry, fresh linen, steamed clothes or something else entirely – we stay flexible.",
    addons:[["shirt","Laundry & garment care","Washing machine and tumble dryer"],["bed","Fresh bed linen","We make the bed fresh and tidy"],["steam","Garment steaming","Gentle help with your clothes"],["oven","Oven cleaning","A thorough interior clean"],["spray","Extra thorough cleaning","When your home needs a little more"],["plus","Something else?","Ask us – we are flexible"]],
    otherTitle:"We also help with", otherServices:[["cabin","Holiday homes","Cleaning before, during or after your stay."],["office","Offices","A clean and welcoming workplace."],["camper","Motorhomes & caravans","Interior cleaning before your next adventure."],["stairs","Stairwells","For housing associations and property owners."]]
  }
} as const;

function ServiceIcon({name}:{name:string}){
  const common={fill:"none",stroke:"currentColor",strokeWidth:1.8,strokeLinecap:"round" as const,strokeLinejoin:"round" as const};
  const paths:Record<string,React.ReactNode>={
    home:<><path d="M4 11.5 12 5l8 6.5V20H4Z"/><path d="M9 20v-6h6v6"/></>, shirt:<><path d="m8 5-5 3 2 4 3-1v9h8v-9l3 1 2-4-5-3c-1 2-7 2-8 0Z"/></>,
    bed:<><path d="M3 19V8m0 7h18v4M7 15v-4h5c2 0 3 1 3 4M4 11h3v4"/></>, steam:<><path d="M9 6c-2 2 2 3 0 5m5-7c-2 2 2 3 0 5M6 20h12l-2-7H8Z"/></>,
    oven:<><rect x="5" y="3" width="14" height="18" rx="2"/><path d="M5 8h14M8 5.5h.01M11 5.5h.01M9 12h6v5H9Z"/></>, spray:<><path d="M9 7h7l2 3v10H7V10Z"/><path d="M11 7V4h5l2 2M14 13h4M4 9h1M3 6l2 1M5 3l1 2"/></>, check:<><circle cx="12" cy="12" r="9"/><path d="m8 12 2.6 2.6L16.5 9"/></>,
    plus:<><circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/></>, cabin:<><path d="M3 12 12 5l9 7M5 11v9h14v-9M9 20v-5h6v5"/><path d="M17 6v3"/></>,
    office:<><rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01M10 21v-3h4v3"/></>, camper:<><path d="M3 8h12l5 5v5H3ZM15 8v5h5M7 18a2 2 0 1 0 0 .1M17 18a2 2 0 1 0 0 .1"/></>, stairs:<><path d="M4 19h5v-4h4v-4h4V7h3"/></>
  };
  return <svg viewBox="0 0 24 24" aria-hidden="true" {...common}>{paths[name]??paths.check}</svg>;
}

function ServiceShowcase({lang}:{lang:Lang}){
  const content=serviceDetails[lang];
  return <section className="service-showcase" id="services" aria-labelledby="services-title">
    <div className="showcase-heading"><div><p className="eyebrow"><span/>{content.eyebrow}</p><h2 id="services-title">{content.title}</h2><p>{content.intro}</p></div><small>{content.local}</small></div>
    <article className="home-cleaning-card"><div className="home-cleaning-copy"><p className="service-kicker">{content.primaryLabel}</p><div className="home-title"><span className="service-round-icon"><ServiceIcon name="home"/></span><h3>{content.primaryTitle}</h3></div><p>{content.primaryText}</p><div className="service-promise"><span><ServiceIcon name="bed"/></span><div><strong>{content.promiseTitle}</strong><small>{content.promiseText}</small></div></div><ul>{content.included.map(item=><li key={item}><span aria-hidden="true">✓</span>{item}</li>)}</ul><a className="service-primary-cta" href="#quote">{content.quote}<span aria-hidden="true">→</span></a></div><div className="home-cleaning-visual"><img src="/hotel-feel-bedroom.jpg" alt={content.visualAlt}/><span className="visual-shade" aria-hidden="true"/><p>{content.visualStatement}</p><span className="visual-tag">{content.visualTag}</span></div></article>
    <div className="addons-panel"><div className="addons-heading"><div><span className="addons-kicker">{content.addonKicker}</span><h3>{content.addonTitle}</h3><p>{content.addonIntro}</p></div><a href="#quote">{lang==="sv"?"Fråga om tillägg":"Ask about add-ons"}<span aria-hidden="true">→</span></a></div><div className="addons-grid">{content.addons.map(([icon,title,text])=><article key={title}><span className="addon-icon"><ServiceIcon name={icon}/></span><h4>{title}</h4><p>{text}</p></article>)}</div></div>
    <div className="other-services"><h3>{content.otherTitle}</h3><div className="other-services-grid">{content.otherServices.map(([icon,title,text])=><a href="#quote" key={title}><span className="other-icon"><ServiceIcon name={icon}/></span><span><strong>{title}</strong><small>{text}</small></span><i aria-hidden="true">→</i></a>)}</div></div>
  </section>;
}
