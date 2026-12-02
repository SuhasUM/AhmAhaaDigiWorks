"use client";
import {useEffect,useRef} from "react";
import Image from "next/image";
import {content} from "@/lib/content";

export default function CrewPoster(){
 const section=useRef<HTMLElement>(null),theatre=useRef<HTMLDivElement>(null),frame=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null),opener=useRef<HTMLButtonElement>(null);
 useEffect(()=>{
  // Tie the reveal to visible scroll distance, rather than a one-shot timer.
  // Normalize against the available viewport so tall posters can still open fully.
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  let pending=0;
  function update(){
   pending=0;
   if(!theatre.current||!section.current)return;
   const bounds=theatre.current.getBoundingClientRect();
   const top=70,bottom=innerHeight*.95;
   const visible=Math.max(0,Math.min(bounds.bottom,bottom)-Math.max(bounds.top,top));
   const coverage=visible/Math.max(1,Math.min(bounds.height,bottom-top));
   const progress=reduced.matches?1:Math.max(0,Math.min(1,(coverage-.2)/.65));
   section.current.style.setProperty('--poster-reveal',String(progress));
  }
  function schedule(){if(!pending)pending=requestAnimationFrame(update)}
  update();
  addEventListener('scroll',schedule,{passive:true});
  addEventListener('resize',schedule);
  reduced.addEventListener('change',schedule);
  return()=>{cancelAnimationFrame(pending);removeEventListener('scroll',schedule);removeEventListener('resize',schedule);reduced.removeEventListener('change',schedule)};
 },[]);
 function tilt(e:React.PointerEvent<HTMLDivElement>){if(e.pointerType!=="mouse"||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const r=e.currentTarget.getBoundingClientRect();frame.current?.style.setProperty('--poster-x',`${-(e.clientY-r.top-r.height/2)/100}deg`);frame.current?.style.setProperty('--poster-y',`${(e.clientX-r.left-r.width/2)/150}deg`)}
 function reset(){frame.current?.style.setProperty('--poster-x','0deg');frame.current?.style.setProperty('--poster-y','0deg')}
 function close(){dialog.current?.close();opener.current?.focus({preventScroll:true})}
 return <section id="full-crew" ref={section} className="gang-premiere">
  <div className="premiere-topline"><span>THE HUMAN SIDE OF THE AHA EFFECT.</span><span>AHM AHAA ORIGINAL / FULL CAST</span></div>
  <div className="premiere-title"><div><span className="premiere-eyebrow">SOME TEAMS WORK TOGETHER. WE CLICK.</span><h3>Different minds.<br/><em>One legendary gang.</em></h3></div><span className="premiere-seal" aria-hidden="true">✳</span></div>
  <div className="poster-theatre" ref={theatre} onPointerMove={tilt} onPointerLeave={reset}>
   <div className="poster-backlight" aria-hidden="true"/><div className="poster-orbit" aria-hidden="true"/>
   <div className="poster-depth" ref={frame}><div className="poster-backing backing-one" aria-hidden="true"/><div className="poster-backing backing-two" aria-hidden="true"/>
    <figure className="gang-poster"><div className="poster-film-edge" aria-hidden="true"/><div className="poster-image"><Image src="/assets/team/gang-of-ahmahaa.png" width={1920} height={1080} sizes="(max-width:760px) 92vw, 88vw" alt="Gang of Ahmahaa (Khiladigalu) — the AHM AHAA Digi Works crew together in the supplied orange and black group poster"/><span className="poster-light-pass" aria-hidden="true"/></div><figcaption><span>THE GANG OF AHM AHAA <b>© {content.copyrightYear}</b></span><span>IDEAS. CHEMISTRY. A LITTLE BEAUTIFUL CHAOS.</span></figcaption></figure>
   </div>
  </div>
  <div className="premiere-bottom"><p>A little chaos.<br/><em>A lot of chemistry.</em></p><button ref={opener} className="poster-open" onClick={()=>dialog.current?.showModal()}>VIEW THE FULL POSTER <span aria-hidden="true">↗</span></button><a href="#contact" className="pill yellow">Make your next big thing with us <span className="circle-arrow">↗</span></a></div>
  <dialog ref={dialog} className="gang-lightbox" data-lenis-prevent aria-label="Full Gang of Ahmahaa poster" onCancel={e=>{e.preventDefault();close()}} onClick={e=>{if(e.target===dialog.current)close()}}><button onClick={close} className="gang-lightbox-close" aria-label="Close group poster">✕</button><Image src="/assets/team/gang-of-ahmahaa.png" width={1920} height={1080} sizes="95vw" alt="Full Gang of Ahmahaa (Khiladigalu) group poster"/></dialog>
 </section>;
}
