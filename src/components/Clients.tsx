"use client";
import {useEffect,useState} from "react";
import Image from "next/image";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {clients} from "@/lib/people";
export default function Clients(){
  const [filter,setFilter]=useState("All");
  useEffect(()=>{const frame=requestAnimationFrame(()=>ScrollTrigger.refresh());return()=>cancelAnimationFrame(frame)},[filter]);
  return <section id="work" className="client-world section-pad">
    <div className="section-meta"><span>03 / THE COMPANY WE KEEP</span><span>BENGALURU BUSINESSES. DISTINCTIVE STORIES.</span></div>
    <div className="client-heading"><h2>Real brands.<br/><em>Real aha energy.</em></h2><div className="client-count">08<small>ACTIVE CLIENTS<br/>AND COUNTING.</small></div></div>
    <div className="client-toolbar"><p>From your next coffee to people who care.<br/>Meet the brands in our orbit.</p><div role="group" aria-label="Filter clients">{["All","Food & drink","Healthcare"].map(f=><button key={f} aria-pressed={filter===f} onClick={()=>setFilter(f)}>{f} <span>{f==="All"?"08":f==="Healthcare"?"03":"05"}</span></button>)}</div></div>
    <div className={`client-mosaic ${filter!=="All"?"client-filtered":""}`}>{clients.filter(c=>filter==="All"||c.sector===filter).map((c,i)=><a className={`brand-world brand-world-${c.style}`} key={c.handle} href={`https://www.instagram.com/${c.handle}/`} target="_blank" rel="noreferrer" style={{"--brand":c.color,"--ink":c.ink} as React.CSSProperties} aria-label={`Visit ${c.name} on Instagram`}>
      <div className="brand-world-art"><div className="brand-art-grid"/><span className="brand-world-index">{String(clients.indexOf(c)+1).padStart(2,"0")} / IN OUR ORBIT</span><span className="brand-world-arrow">↗</span>
        {c.style==="health"?<><span className="health-orbit"/><div className="doctor-image"><Image src={`/assets/clients/${c.identity}.webp`} width={200} height={200} alt={c.name}/></div><span className="brand-poster-word">HUMAN<br/><em>first.</em></span><span className="health-plus">+</span></>:c.image?<><span className="brand-poster-word">{c.style==="coffee"?<>THE DAILY<br/><em>good.</em></>:c.style==="cafe"?<>TASTE.<br/><em>together.</em></>:<>SWEET<br/><em>escape.</em></>}</span><div className="brand-poster"><Image src={`/assets/clients/${c.image}.webp`} fill sizes="(max-width:760px) 65vw, 30vw" alt={`${c.name} — imagery from its Instagram profile`}/></div><span className="brand-sticker">{c.style==="coffee"?"FRESHLY IN YOUR FEED":c.style==="cafe"?"ROOTED IN NAMMA BENGALURU":"SCOOP. SMILE. REPEAT."}</span></>:<><span className="identity-orbit"/><div className="brand-identity"><Image src={`/assets/clients/${c.identity}.webp`} width={150} height={150} alt={`${c.name} profile identity`}/></div><span className="identity-line">{c.style==="charbi"?"BOLD BY NATURE.":"ROOTED IN TRADITION."}</span><span className="identity-spark">✳</span></>}
      </div><div className="brand-world-info"><span className="brand-category">{c.category}</span><h3>{c.name}</h3><p>{c.description}</p><span className="brand-handle">@{c.handle} <span>VIEW PROFILE ↗</span></span></div>
    </a>)}</div>
    <div className="client-closing"><span>DIFFERENT WORLDS. ONE CREATIVE PARTNER.</span><a href="#contact">Your brand belongs here, too. ↗</a></div>
  </section>;
}
