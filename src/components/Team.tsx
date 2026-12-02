"use client";
import {useEffect,useRef,useState} from "react";
import Image from "next/image";
import AdithyaPortrait from "./AdithyaPortrait";
import CrewPoster from "./CrewPoster";
import {team} from "@/lib/people";
export default function Team(){
 const root=useRef<HTMLElement>(null);const [active,setActive]=useState(0);
 useEffect(()=>{const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add('cast-arrived');setActive(Number((e.target as HTMLElement).dataset.cast))}}),{threshold:.35});root.current?.querySelectorAll('.cast-chapter').forEach(el=>observer.observe(el));return()=>observer.disconnect()},[]);
 return <section id="team" className="cast-odyssey" ref={root}>
  <div className="odyssey-opening"><div className="section-meta"><span>05 / THE HUMAN SIDE OF EXTRAORDINARY</span><span>11 PEOPLE. ONE CREATIVE FORCE.</span></div><span className="odyssey-kicker">BEHIND EVERY AHA, THERE’S A HUMAN.</span><h2>Not just<br/><em>great minds.</em><br/>A different<br/><span>kind of energy.</span></h2><div className="odyssey-opening-orb" aria-hidden="true">✳</div><p>Meet the people who bring the spark.<br/>Scroll into their world.</p><span className="odyssey-scroll">ELEVEN ORIGINALS ↓</span></div>
  <nav className="odyssey-index" aria-label="Jump to a crew member">{team.map((p,i)=><a href={`#cast-${i}`} key={p.image} aria-label={`Meet ${p.name}`} aria-current={active===i?'true':undefined}>{String(i+1).padStart(2,'0')}</a>)}</nav>
  <div className="odyssey-chapters">{team.map((p,i)=><article id={`cast-${i}`} data-cast={i} key={p.image} className={`cast-chapter chapter-${i%4} ${i%2?'cast-reverse':''}`} style={{'--person-light':p.color} as React.CSSProperties}>
   <div className="chapter-scene"><div className="chapter-beam"/><div className="chapter-eclipse"/><div className="chapter-rings"/><span className="chapter-code">{String(i+1).padStart(2,'0')} / AHM AHAA ORIGINAL</span><span className="chapter-backtype" aria-hidden="true">{p.short}</span><div className="chapter-photo">{p.image==="adithya"?<AdithyaPortrait/>:<Image src={`/assets/team/${p.image}.webp`} fill sizes="(max-width:760px) 90vw, 58vw" alt={`${p.name}, ${p.role}`}/>}</div><span className="chapter-symbol" aria-hidden="true">{p.symbol}</span><span className="chapter-baseline">{p.group} / BENGALURU</span></div>
   <div className="chapter-story"><span className="chapter-number">{String(i+1).padStart(2,'0')}<small>/ 11</small></span><span className="chapter-role">{p.role}</span><h3>{p.name}</h3><span className="chapter-quote">“{p.nickname.toLowerCase()}”</span><div className="chapter-divider"/><p>One original mind.<br/>Part of something bigger.</p><a href={i<10?`#cast-${i+1}`:'#full-crew'}>{i<10?'MEET THE NEXT MIND':'THE WHOLE PICTURE'} <span>↓</span></a></div>
  </article>)}</div>
  <CrewPoster/>
 </section>;
}
