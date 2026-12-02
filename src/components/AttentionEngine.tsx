"use client";
import dynamic from "next/dynamic";
import {useEffect,useRef,useState} from "react";
import {content} from "@/lib/content";
const EngineScene=dynamic(()=>import("./EngineScene"),{ssr:false});
const symbols=["♡","◉","⌘","↗"];
export default function AttentionEngine(){
  const [selected,setSelected]=useState(0),[enabled,setEnabled]=useState(false),[visible,setVisible]=useState(false);
  const root=useRef<HTMLDivElement>(null);
  useEffect(()=>{const media=window.matchMedia("(prefers-reduced-motion: reduce)");const hasWebGL=!!document.createElement("canvas").getContext("webgl2");const update=()=>setEnabled(!media.matches&&window.innerWidth>=760&&hasWebGL);update();media.addEventListener("change",update);window.addEventListener("resize",update);const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting),{rootMargin:"100px"});if(root.current)observer.observe(root.current);return()=>{observer.disconnect();media.removeEventListener("change",update);window.removeEventListener("resize",update)}},[]);
  return <div className="attention-engine" ref={root}>
    <div className="engine-corner"><span>THE ATTENTION ENGINE</span><span>INTERACTIVE / 01—04</span></div>
    <div className="engine-viewport">{enabled&&visible?<EngineScene selected={selected} onSelect={setSelected}/>:<div className="engine-fallback" aria-hidden="true">{symbols.map((s,i)=><span key={i} className={selected===i?"engine-symbol-active":""}>{s}</span>)}</div>}<div className="engine-reticle" aria-hidden="true"/><span className="engine-watermark" aria-hidden="true">MAKE<br/>SOME<br/><em>NOISE.</em></span></div>
    <div className="engine-controls"><div className="engine-caption"><span className="engine-led"/><p>Four disciplines.<br/><strong>One beautifully connected system.</strong></p></div><div className="engine-tabs" role="group" aria-label="Explore our four creative disciplines">{content.services.map((s,i)=><button key={s.number} aria-pressed={selected===i} onClick={()=>setSelected(i)}><span>{symbols[i]}</span><small>{s.name}</small><span className="engine-tab-number">0{i+1}</span></button>)}</div></div>
    <p className="engine-current" aria-live="polite">{content.services[selected].name} <span>— {content.services[selected].accent}</span></p>
  </div>;
}
