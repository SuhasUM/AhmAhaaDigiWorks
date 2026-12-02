"use client";
import dynamic from "next/dynamic";
import { useEffect, useState } from "react";
import { content } from "@/lib/content";
import Image from "next/image";
import Clients from "./Clients";
import Team from "./Team";
import Enquiry from "./Enquiry";
import ServiceWorlds from "./ServiceWorlds";
import IdeaJourney from "./IdeaJourney";
import {ScrollTrigger} from "gsap/ScrollTrigger";
const SparkScene = dynamic(() => import("./SparkScene"), { ssr: false });
const Atmosphere = dynamic(()=>import("./Atmosphere"),{ssr:false});
const Motion = dynamic(() => import("./Motion"), { ssr: false });
const Arrow = () => <span aria-hidden="true">↗</span>;
function Icon({type}:{type:string}) {return <svg viewBox="0 0 80 80" fill="none" aria-hidden="true"><g stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">{type === "social" ? <><rect x="15" y="15" width="43" height="38" rx="10"/><path d="m28 53-6 12 20-12M28 29h17M28 38h9M63 25c12 9 11 25-2 34l-1 10-10-7"/></> : type === "web" ? <><rect x="10" y="17" width="60" height="47" rx="5"/><path d="M10 30h60M19 23h1m6 0h1m6 0h1M30 41l-8 7 8 7m20-14 8 7-8 7m-7-17-6 21"/></> : <><circle cx="34" cy="34" r="21"/><path d="m49 50 19 19M22 40l9-11 8 7 9-12M41 24h7v7"/></>}</g></svg>}
export default function Agency(){
  const [menu,setMenu]=useState(false), [motion,setMotion]=useState(false), [loaded,setLoaded]=useState(false);
  useEffect(()=>{
    const media=window.matchMedia("(prefers-reduced-motion: reduce)");
    // Keep the real WebGL sculpture available on capable phones too. The canvas
    // already runs at a capped pixel ratio and uses the low-power GPU hint.
    const update=()=>setMotion(!media.matches && !!document.createElement("canvas").getContext("webgl2"));
    update();media.addEventListener("change",update);
    const timer=setTimeout(()=>setLoaded(true),650);
    const observer=new IntersectionObserver(entries=>entries.forEach(entry=>{if(entry.isIntersecting){entry.target.classList.add("visible");observer.unobserve(entry.target)}}),{threshold:.12});
    document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
    return ()=>{clearTimeout(timer);observer.disconnect();media.removeEventListener("change",update)};
  },[]);
  return <><Atmosphere/><Motion/>
    <div className={`intro ${loaded?"intro-done":""}`} aria-hidden="true"><span>ಅಂ ಅಃ<span className="intro-dot">✳</span></span></div>
    <a href="#main" className="skip-link">Skip to content</a>
    <header className="header"><a className="brand" href="#" aria-label="AHM AHAA Digi Works home"><Image src="/assets/logo.webp" width={145} height={75} alt="ಅಂ ಅಃ Digi Works" className="real-brand-logo"/></a><nav aria-label="Main navigation" className={menu?"nav nav-open":"nav"}>{[["The approach","about"],["What we do","services"],["Our clients","work"],["The crew","team"]].map(([label,id])=><a key={id} href={`#${id}`} onClick={()=>setMenu(false)}>{label}</a>)}</nav><a className="header-cta" href="#contact" onClick={()=>setMenu(false)}>Let’s talk <Arrow/></a><button className="menu-toggle" aria-label={menu?"Close navigation":"Open navigation"} aria-expanded={menu} onClick={()=>setMenu(!menu)}>{menu?"✕":"☰"}</button></header>
    <main id="main">
      <section className="hero" aria-labelledby="hero-title"><div className="hero-topline"><span className="eyebrow"><i/> INDEPENDENT MINDS. UNLIMITED POSSIBILITIES.</span><span className="hero-coordinates">STRATEGY × CREATIVITY × A LITTLE MADNESS</span></div><div className="hero-copy"><h1 id="hero-title">We make<br/>brands go<br/><span className="aha-word">Ahm Ahaa<span className="exclamation">!</span></span></h1><p>That moment when it just clicks.<br/>We build it for your brand.</p><a className="pill yellow" href="#contact">Find your aha moment <span className="circle-arrow"><Arrow/></span></a></div><div className="hero-art"><div className="orbit orbit-one"/><div className="orbit orbit-two"/><div className="art-cross">✳</div><div className="scene-wrap">{motion?<SparkScene/>:<div className="static-spark" aria-hidden="true">✳</div>}</div><span className="art-label label-one">A GOOD IDEA<br/>CHANGES EVERYTHING.</span><span className="art-label label-two">100% ORIGINAL THINKING</span><span className="floating-tag tag-social">♡ &nbsp; make them feel.</span><span className="floating-tag tag-web">↗ &nbsp; make it click.</span><div className="art-index">FIG. 01 / THE AHA EFFECT</div></div><div className="hero-bottom"><a href="#about" className="scroll-link"><span>↓</span> SCROLL FOR THE GOOD STUFF</a><span>DIGITAL MARKETING. HUMAN CONNECTION.</span><span className="hero-note">Born in Bengaluru.<br/>Thinking beyond borders.</span></div></section>
      <div className="marquee" aria-label="Social media, websites, SEO and big ideas"><div>{[0,1,2,3].map(i=><span key={i} aria-hidden={i!==0}>SOCIAL MEDIA <b>✳</b> INFLUENCERS <b>✳</b> WEBSITES <b>✳</b> SEO <b>✳</b> BIG IDEAS <b>✳</b> </span>)}</div></div>
      <section id="about" className="manifesto section-pad"><div className="section-meta reveal"><span>01 / THE WAY WE SEE IT</span><span>ORDINARY IS OVERRATED.</span></div><div className="manifesto-grid"><div className="little-spark reveal">✳<span>THE SPARK<br/>STARTS HERE.</span></div><div><h2 className="manifesto-text reveal">The internet is loud.<br/>Your brand deserves<br/>to be <span className="underline-word">felt.</span></h2><div className="manifesto-bottom reveal"><span className="kannada-note" lang="kn">ಅಂ ಅಃ!<small>THAT’S THE FEELING.</small></span><p>We’re AHM AHAA DIGI WORKS. A creative digital agency turning a business’s “what if” into an audience’s “wow”. From the first scroll to the final click, we connect good ideas with the people who matter.</p></div></div></div></section>
      <ServiceWorlds/>
      <Clients/>
      <section className="aha-interlude" aria-label="One spark. Endless possibilities."><span className="interlude-index">THE AHA EFFECT / EST. IN BENGALURU</span><div className="interlude-orbit" aria-hidden="true"/><p>ONE SPARK.</p><div className="interlude-sculpture" aria-hidden="true">AHAA<span>!</span></div><h2>Endless possibilities.</h2><a href="#contact">LET’S FIND YOURS ↗</a><span className="interlude-star" aria-hidden="true">✳</span></section>
      <IdeaJourney/>
      <Team/>
      <section id="contact" className="contact section-pad"><div className="section-meta"><span>06 / YOUR NEXT BIG THING</span><span className="availability"><i/> OPEN FOR GOOD CONVERSATIONS</span></div><div className="contact-grid"><div className="contact-copy"><span className="contact-kicker">GOT THAT “WHAT IF” FEELING?</span><h2>Let’s make<br/>some <span className="serif-word">aha.</span><span className="contact-star">✳</span></h2><p>New brand? Fresh chapter? Big, slightly<br/>wild idea? We’re already listening.</p><a href={`tel:${content.phoneLink}`} className="contact-phone">{content.phone} <Arrow/></a><a className="business-email" href={`mailto:${content.email}`}>{content.email} ↗</a><span className="business-city">BENGALURU, KARNATAKA · INDIA</span><a className="instagram-link" href={content.instagram} target="_blank" rel="noreferrer">{content.instagramHandle} <Arrow/></a></div><Enquiry/></div></section>
    </main>
    <footer className="footer section-pad"><div className="footer-top"><a href="#" className="footer-brand">AHM AHAA<span>✳</span><small>DIGI WORKS</small></a><div><span>SMALL TEAM. BIG AHA ENERGY.</span><p>{content.tagline}</p><a href={content.whatsapp} target="_blank" rel="noreferrer">Say hello on WhatsApp <Arrow/></a><br/><a href={content.instagram} target="_blank" rel="noreferrer" aria-label="Follow Ahm Ahaa Digi Works on Instagram">Follow us on Instagram <Arrow/></a></div></div><div className="footer-bottom"><span>© {content.copyrightYear} AHM AHAA DIGI WORKS</span><span>MADE WITH INTENT. AND A LITTLE ✳.</span><a href="#">BACK TO TOP ↑</a></div></footer>
  </>;
}

