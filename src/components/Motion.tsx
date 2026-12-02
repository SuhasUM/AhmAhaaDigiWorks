"use client";
import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
export default function Motion(){
  useEffect(()=>{
    if(window.matchMedia("(prefers-reduced-motion: reduce)").matches)return;
    gsap.registerPlugin(ScrollTrigger);
    const lenis=new Lenis({autoRaf:true,anchors:false,duration:1.05,smoothWheel:true});
    lenis.on("scroll",ScrollTrigger.update);
    const ctx=gsap.context(()=>{
      gsap.fromTo(".manifesto-text",{color:"#77796d"},{color:"#fff8e7",scrollTrigger:{trigger:".manifesto-text",start:"top 85%",end:"bottom 45%",scrub:1}});
      gsap.fromTo(".interlude-sculpture",{rotateX:32,rotateY:-18,rotateZ:-11,y:35},{rotateX:6,rotateY:12,rotateZ:3,y:-15,ease:"none",scrollTrigger:{trigger:".aha-interlude",start:"top bottom",end:"bottom top",scrub:1}});
      gsap.utils.toArray<HTMLElement>(".brand-world-art").forEach(card=>{gsap.fromTo(card,{rotateX:8,y:35},{rotateX:0,y:0,duration:1,ease:"power3.out",scrollTrigger:{trigger:card,start:"top 92%",toggleActions:"play none none none"}})});
      gsap.utils.toArray<HTMLElement>(".chapter-eclipse").forEach(orb=>gsap.to(orb,{rotation:50,ease:"none",scrollTrigger:{trigger:orb.closest(".cast-chapter"),start:"top bottom",end:"bottom top",scrub:1}}));
    });
    const goToAnchor=(hash:string,immediate=false)=>{
      let id:string;try{id=decodeURIComponent(hash.slice(1))}catch{return}
      const target=id?document.getElementById(id):null;
      if(id&&!target)return;
      ScrollTrigger.refresh();
      const destination=target?(target.closest<HTMLElement>(".pin-spacer")||target):0;
      lenis.scrollTo(destination,{immediate,force:true});
    };
    const anchorClick=(event:MouseEvent)=>{
      if(event.defaultPrevented||event.button!==0||event.metaKey||event.ctrlKey||event.shiftKey||event.altKey)return;
      const link=(event.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"]');
      if(!link)return;const hash=link.getAttribute("href")||"#";
      event.preventDefault();goToAnchor(hash);history.replaceState(null,"",hash);
    };
    document.addEventListener("click",anchorClick);
    const anchorFrame=requestAnimationFrame(()=>{if(window.location.hash)goToAnchor(window.location.hash,true)});
    const fine=window.matchMedia("(pointer:fine)").matches;
    const magnets=[...document.querySelectorAll<HTMLElement>(".pill")];
    const magnet=(event:PointerEvent)=>{if(!fine)return;const el=event.currentTarget as HTMLElement;const r=el.getBoundingClientRect();gsap.to(el,{x:(event.clientX-r.left-r.width/2)*.13,y:(event.clientY-r.top-r.height/2)*.2,duration:.35,overwrite:true})};
    const reset=(event:PointerEvent)=>gsap.to(event.currentTarget,{x:0,y:0,duration:.5,ease:"elastic.out(1,.5)"});
    magnets.forEach(el=>{el.addEventListener("pointermove",magnet);el.addEventListener("pointerleave",reset)});
    return()=>{cancelAnimationFrame(anchorFrame);document.removeEventListener("click",anchorClick);lenis.destroy();ctx.revert();magnets.forEach(el=>{el.removeEventListener("pointermove",magnet);el.removeEventListener("pointerleave",reset)})};
  },[]);
  return null;
}
