"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Line } from "@react-three/drei";
import { useEffect, useMemo, useRef, useState } from "react";
import * as THREE from "three";
import { particleVertex, particleFragment } from "@/shaders/particles";

const GOLD = "#ffd23f";

function Fireflies() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 }, uPointer: { value: new THREE.Vector2() } }), []);
  const [positions, sizes] = useMemo(() => {
    const p = new Float32Array(650 * 3), s = new Float32Array(650);
    for (let i = 0; i < 650; i++) {
      const a = i * 2.399963, radius = 1.1 + ((i * 37) % 100) / 27;
      p[i * 3] = Math.cos(a) * radius;
      p[i * 3 + 1] = Math.sin(a) * radius;
      p[i * 3 + 2] = Math.sin(i * 74.7) * 2 - 1.4;
      s[i] = 1 + ((i * 17) % 5);
    }
    return [p, s];
  }, []);
  useFrame(({ clock, pointer }) => {
    if (!material.current) return;
    material.current.uniforms.uTime.value = clock.elapsedTime;
    material.current.uniforms.uPointer.value.copy(pointer);
  });
  return <points><bufferGeometry><bufferAttribute attach="attributes-position" args={[positions, 3]} /><bufferAttribute attach="attributes-aSize" args={[sizes, 1]} /></bufferGeometry><shaderMaterial ref={material} uniforms={uniforms} vertexShader={particleVertex} fragmentShader={particleFragment} transparent depthWrite={false} blending={THREE.AdditiveBlending} /></points>;
}

// A camera-facing atmospheric halo, rather than a costly full-screen bloom pass.
function Halo() {
  const material = useRef<THREE.ShaderMaterial>(null);
  const uniforms = useMemo(() => ({ uTime: { value: 0 } }), []);
  useFrame(({ clock }) => { if (material.current) material.current.uniforms.uTime.value = clock.elapsedTime; });
  return <mesh position={[0, 0, -.9]}><planeGeometry args={[8, 8]} /><shaderMaterial ref={material} uniforms={uniforms} transparent depthWrite={false} blending={THREE.AdditiveBlending}
    vertexShader={`varying vec2 vUv; void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`}
    fragmentShader={`varying vec2 vUv; uniform float uTime;
    void main(){vec2 p=(vUv-.5)*2.;float r=length(p);float a=atan(p.y,p.x);
    float glow=exp(-r*r*12.)*.2;float ring=exp(-pow((r-.44)*65.,2.))*.15;
    float rays=pow(abs(sin(a*6.+uTime*.07)),25.)*exp(-r*6.)*.14;
    gl_FragColor=vec4(1.,.58,.06,(glow+ring+rays)*(0.95+.05*sin(uTime)));}`}/></mesh>;
}

function Corona({boost}:{boost:React.RefObject<number>}) {
  const root = useRef<THREE.Group>(null);
  const blades = useRef<THREE.InstancedMesh>(null);
  const temp = useMemo(() => new THREE.Object3D(), []);
  const blade = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-.09, .95); s.bezierCurveTo(-.6, 1.3, -1.15, 2.12, -.42, 2.85);
    s.bezierCurveTo(-.68, 2.12, .32, 1.72, .29, 1.2); s.quadraticCurveTo(.24, 1., -.09, .95);
    return new THREE.ExtrudeGeometry(s, { depth: .12, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: .055, bevelThickness: .05, curveSegments: 16 });
  }, []);
  useEffect(() => () => blade.dispose(), [blade]);
  useFrame(({ clock, pointer }, delta) => {
    const t = clock.elapsedTime;
    // Assemble into a complete sun in the first 1.5 seconds, then breathe gently.
    const reveal = 1 - Math.pow(1 - Math.min(t / 1.5, 1), 3);
    if (root.current) {
      root.current.rotation.z = t * .1 + boost.current*.45;
      root.current.rotation.y = THREE.MathUtils.damp(root.current.rotation.y, .18 + pointer.x * .35, 3, delta);
      root.current.rotation.x = THREE.MathUtils.damp(root.current.rotation.x, -.23 - pointer.y * .25, 3, delta);
    }
    if (blades.current) {
      for (let i = 0; i < 9; i++) {
        const a = i / 9 * Math.PI * 2;
        temp.position.set(Math.sin(a) * ((1-reveal)*1.4+boost.current*.38), Math.cos(a)*((1-reveal)*1.4+boost.current*.38), Math.sin(i*2.4+t*.7)*.35);
        temp.rotation.set(Math.sin(i*2.4)*.25, Math.cos(i*1.7)*.2, a + (1-reveal)*.6);
        temp.scale.setScalar((.92 + Math.sin(i*1.9+t*.8)*.065) * reveal);
        temp.updateMatrix();blades.current.setMatrixAt(i,temp.matrix);
      }
      blades.current.instanceMatrix.needsUpdate = true;
    }
  });
  return <group ref={root}><instancedMesh ref={blades} args={[blade, undefined, 9]}><meshPhysicalMaterial color={GOLD} metalness={.65} roughness={.22} clearcoat={1} side={THREE.DoubleSide} /></instancedMesh></group>;
}

function Core({ boost }: { boost: React.RefObject<number> }) {
  const group = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const ring = useRef<THREE.Group>(null);
  useFrame(({ clock }, delta) => {
    const t=clock.elapsedTime;
    if(group.current)group.current.rotation.y=Math.sin(t*.4)*.1;
    if(core.current)core.current.scale.setScalar(1+Math.sin(t*1.5)*.025+boost.current*.08);
    if(ring.current){ring.current.rotation.z=-t*.3;ring.current.rotation.y=Math.sin(t*.4)*.3;}
    boost.current=THREE.MathUtils.damp(boost.current,0,2,delta);
  });
  return <group ref={group}>
    <mesh ref={core}><sphereGeometry args={[.88,48,32]}/><meshPhysicalMaterial color="#16130b" metalness={.95} roughness={.19} clearcoat={1}/></mesh>
    <mesh rotation={[.2,.3,.15]}><icosahedronGeometry args={[.98,1]}/><meshBasicMaterial color={GOLD} wireframe transparent opacity={.25}/></mesh>
    <group ref={ring}>
      <mesh rotation={[Math.PI/2.1,.2,0]}><torusGeometry args={[1.06,.018,8,120,.9*Math.PI]}/><meshBasicMaterial color="#ffeab0" toneMapped={false}/></mesh>
      <mesh rotation={[.4,Math.PI/2,0]}><torusGeometry args={[1.04,.014,8,120,1.4*Math.PI]}/><meshBasicMaterial color={GOLD} toneMapped={false}/></mesh>
    </group>
    <group position={[0,.02,1.02]}>
      <mesh rotation={[0,0,-.08]} position={[0,.12,0]}><capsuleGeometry args={[.1,.4,6,12]}/><meshBasicMaterial color="#fff2be" toneMapped={false}/></mesh>
      <mesh position={[0,-.34,0]}><sphereGeometry args={[.105,16,16]}/><meshBasicMaterial color={GOLD} toneMapped={false}/></mesh>
    </group>
  </group>;
}

function Orbit({index}:{index:number}) {
  const root=useRef<THREE.Group>(null), comet=useRef<THREE.Mesh>(null);
  const points=useMemo(()=>Array.from({length:145},(_,i)=>{const a=i/144*Math.PI*2;return new THREE.Vector3(Math.cos(a)*3.05,Math.sin(a)*3.05,0)}),[]);
  useFrame(({clock})=>{const t=clock.elapsedTime;if(root.current){root.current.rotation.set(1.03+index*.47,.25+index*.65,t*(index===0?.035:-.028));}if(comet.current){const a=t*(.35+index*.13)+index*2;comet.current.position.set(Math.cos(a)*3.05,Math.sin(a)*3.05,0)}});
  return <group ref={root}>
    <Line points={points} color={index===0?"#e4b835":"#8d7131"} lineWidth={index===0?1:.6} transparent opacity={index===0?.55:.3}/>
    <mesh ref={comet}><sphereGeometry args={[.055,12,12]}/><meshBasicMaterial color="#fff2b4" toneMapped={false}/></mesh>
  </group>;
}

function Satellite({type,phase}:{type:"heart"|"web"|"search";phase:number}){
  const root=useRef<THREE.Group>(null);
  const lines=useMemo(()=>{
    if(type==="web")return [[[-.25,-.17],[.25,-.17],[.25,.17],[-.25,.17],[-.25,-.17]],[[-.25,.07],[.25,.07]],[[-.1,-.02],[-.16,-.07],[-.1,-.12]],[[.1,-.02],[.16,-.07],[.1,-.12]]];
    if(type==="search")return [Array.from({length:33},(_,i)=>[Math.cos(i/32*Math.PI*2)*.16-.04,Math.sin(i/32*Math.PI*2)*.16+.04]),[[.08,-.08],[.25,-.25]]];
    return [Array.from({length:65},(_,i)=>{const t=i/64*Math.PI*2;return [Math.pow(Math.sin(t),3)*.25,(13*Math.cos(t)-5*Math.cos(2*t)-2*Math.cos(3*t)-Math.cos(4*t))*.017]})];
  },[type]);
  useFrame(({clock,pointer})=>{if(!root.current)return;const a=phase+clock.elapsedTime*.1;root.current.position.set(Math.cos(a)*2.75+pointer.x*.07,Math.sin(a)*2.5+pointer.y*.07,.8+Math.sin(a)*.3);root.current.rotation.z=Math.sin(clock.elapsedTime*.5+phase)*.15;});
  return <group ref={root}><mesh><circleGeometry args={[.38,48]}/><meshBasicMaterial color="#13120b" transparent opacity={.94}/></mesh><mesh><ringGeometry args={[.375,.38,48]}/><meshBasicMaterial color="#9d8237"/></mesh>{lines.map((points,i)=><Line key={i} points={points.map(([x,y])=>new THREE.Vector3(x,y,.02))} color="#ffe183" lineWidth={1.4}/>)}</group>;
}

function Ignition({boost}:{boost:React.RefObject<number>}){
  const root=useRef<THREE.Group>(null);
  useFrame(({clock,pointer},delta)=>{if(!root.current)return;const t=clock.elapsedTime;const intro=1-Math.pow(1-Math.min(t/1.4,1),3);root.current.scale.setScalar(.72+intro*.28+boost.current*.035);root.current.rotation.y=THREE.MathUtils.damp(root.current.rotation.y,pointer.x*.12,3,delta);root.current.position.y=Math.sin(t*.45)*.06;});
  return <group ref={root}><Halo/><Fireflies/><Corona boost={boost}/><Core boost={boost}/><Orbit index={0}/><Orbit index={1}/><Orbit index={2}/><Satellite type="heart" phase={2.5}/><Satellite type="web" phase={.45}/><Satellite type="search" phase={4.7}/></group>;
}

export default function SparkScene(){
  const wrap=useRef<HTMLDivElement>(null),boost=useRef(0);
  const [visible,setVisible]=useState(true);
  useEffect(()=>{const observer=new IntersectionObserver(([entry])=>setVisible(entry.isIntersecting));if(wrap.current)observer.observe(wrap.current);return()=>observer.disconnect()},[]);
  return <div ref={wrap} className="ignition-canvas" onPointerDown={()=>{boost.current=1}}><Canvas aria-hidden="true" frameloop={visible?"always":"never"} dpr={[1,1.5]} camera={{position:[0,0,8.8],fov:46}} gl={{alpha:true,antialias:true,powerPreference:"low-power"}}><ambientLight intensity={.8}/><directionalLight position={[2,4,5]} intensity={5} color="#fff4d5"/><directionalLight position={[-3,-2,3]} intensity={3} color="#ffaf23"/><pointLight position={[0,0,3]} intensity={15} color="#ffd23f"/><Ignition boost={boost}/></Canvas><button className="ignition-control" onClick={()=>{boost.current=1}} aria-label="Ignite the golden sculpture">IGNITE THE IDEA <span aria-hidden="true">↗</span></button></div>;
}
