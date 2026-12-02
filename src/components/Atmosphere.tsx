"use client";
import {useEffect,useRef} from "react";
export default function Atmosphere(){
 const ref=useRef<HTMLCanvasElement>(null);
 useEffect(()=>{const canvas=ref.current;if(!canvas||matchMedia('(prefers-reduced-motion: reduce)').matches)return;const gl=canvas.getContext('webgl',{alpha:true,antialias:false,powerPreference:'low-power'});if(!gl)return;
 const shader=(type:number,source:string)=>{const s=gl.createShader(type)!;gl.shaderSource(s,source);gl.compileShader(s);return s};
 const v=shader(gl.VERTEX_SHADER,'attribute vec2 p;varying vec2 uv;void main(){uv=p*.5+.5;gl_Position=vec4(p,0.,1.);}');
 const f=shader(gl.FRAGMENT_SHADER,`precision mediump float;varying vec2 uv;uniform float t;uniform float scroll;uniform vec2 mouse;
 void main(){vec2 p=uv-.5;float a=atan(p.y,p.x);float r=length(p);float bend=sin(p.y*4.+t*.13+scroll*.7)*.24;float ribbon=exp(-abs(p.x-bend-mouse.x*.08)*24.);float halo=exp(-length(p-vec2(mouse.x*.2,mouse.y*.1))*4.);float arc=pow(max(0.,sin(r*15.-t*.17+scroll*.4)),28.)*.25;float light=ribbon*.095+halo*.055+arc*.04;gl_FragColor=vec4(vec3(1.,.69,.12)*light,light);}`);
 const program=gl.createProgram()!;gl.attachShader(program,v);gl.attachShader(program,f);gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS)){gl.deleteProgram(program);gl.deleteShader(v);gl.deleteShader(f);return}gl.useProgram(program);
 const buffer=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,buffer);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array([-1,-1,1,-1,-1,1,-1,1,1,-1,1,1]),gl.STATIC_DRAW);const p=gl.getAttribLocation(program,'p');gl.enableVertexAttribArray(p);gl.vertexAttribPointer(p,2,gl.FLOAT,false,0,0);
 const time=gl.getUniformLocation(program,'t'),scroll=gl.getUniformLocation(program,'scroll'),mouse=gl.getUniformLocation(program,'mouse');let mx=0,my=0,frame=0,last=0;
 const resize=()=>{canvas.width=Math.round(innerWidth*.65);canvas.height=Math.round(innerHeight*.65);gl.viewport(0,0,canvas.width,canvas.height)};resize();
 const move=(e:PointerEvent)=>{mx=e.clientX/innerWidth-.5;my=.5-e.clientY/innerHeight};
 const draw=(now:number)=>{frame=requestAnimationFrame(draw);if(document.hidden||now-last<40)return;last=now;gl.uniform1f(time,now*.001);gl.uniform1f(scroll,window.scrollY/innerHeight);gl.uniform2f(mouse,mx,my);gl.drawArrays(gl.TRIANGLES,0,6)};frame=requestAnimationFrame(draw);window.addEventListener('resize',resize);window.addEventListener('pointermove',move,{passive:true});
 return()=>{cancelAnimationFrame(frame);window.removeEventListener('resize',resize);window.removeEventListener('pointermove',move);gl.deleteBuffer(buffer);gl.deleteProgram(program);gl.deleteShader(v);gl.deleteShader(f)};
 },[]);
 return <><canvas ref={ref} className="site-atmosphere" aria-hidden="true"/><div className="cinematic-grain" aria-hidden="true"/></>;
}
