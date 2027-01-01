import React, { useRef } from 'react';
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface HeroProps { onOpenBrief: (type: 'web' | 'auto') => void; }

function ApertureScene() {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();
  const px = useMotionValue(0), py = useMotionValue(0);
  const rx = useSpring(useTransform(py, [-.5,.5], [4,-4]), { stiffness:110, damping:24 });
  const ry = useSpring(useTransform(px, [-.5,.5], [-5,5]), { stiffness:110, damping:24 });
  const { scrollYProgress } = useScroll({ target:ref, offset:['start end','end start'] });
  const y = useSpring(useTransform(scrollYProgress,[0,1],[18,-22]), { stiffness:90,damping:28 });
  const move = (e:React.PointerEvent<HTMLDivElement>) => {
    if(reduced || e.pointerType==='touch') return;
    const r=e.currentTarget.getBoundingClientRect(); px.set((e.clientX-r.left)/r.width-.5); py.set((e.clientY-r.top)/r.height-.5);
  };
  const reset=()=>{px.set(0);py.set(0);};
  return <div ref={ref} className="aw-aperture" onPointerMove={move} onPointerLeave={reset} role="img" aria-label="Escultura geométrica luminosa que representa estrategia, diseño y tecnología">
    <div className="aw-aperture__meta"><span>FIG. 01 / ARQUITECTURA DIGITAL</span><span>UN SISTEMA. MÚLTIPLES POSIBILIDADES.</span></div>
    <motion.div className="aw-aperture__stage" style={reduced?undefined:{rotateX:rx,rotateY:ry,y}}>
      <div className="aw-aperture__aura"/><div className="aw-aperture__orbit aw-aperture__orbit--a"/><div className="aw-aperture__orbit aw-aperture__orbit--b"/>
      <svg className="aw-aperture__object" viewBox="0 0 640 620" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
        <defs>
          <linearGradient id="aw-metal" x1="120" y1="80" x2="530" y2="540" gradientUnits="userSpaceOnUse"><stop stopColor="#B8FFF4"/><stop offset=".3" stopColor="#287E8C"/><stop offset=".72" stopColor="#12364C"/><stop offset="1" stopColor="#07131F"/></linearGradient>
          <linearGradient id="aw-glass" x1="220" y1="140" x2="430" y2="470" gradientUnits="userSpaceOnUse"><stop stopColor="#D5FFF8" stopOpacity=".5"/><stop offset=".35" stopColor="#48C9C4" stopOpacity=".25"/><stop offset="1" stopColor="#071725" stopOpacity=".8"/></linearGradient>
          <radialGradient id="aw-light"><stop stopColor="#C5FFF7" stopOpacity=".95"/><stop offset=".2" stopColor="#4ACBC8" stopOpacity=".65"/><stop offset="1" stopColor="#0E5367" stopOpacity="0"/></radialGradient>
          <filter id="aw-blur"><feGaussianBlur stdDeviation="17"/></filter>
        </defs>
        <ellipse cx="320" cy="320" rx="215" ry="215" fill="#42D5D0" fillOpacity=".18" filter="url(#aw-blur)"/>
        <path d="M320 58 520 174V405L320 520 120 405V174L320 58Z" fill="url(#aw-metal)" fillOpacity=".16" stroke="#77E9E1" strokeOpacity=".8" strokeWidth="2"/>
        <path d="M320 94 488 191V386L320 483 152 386V191L320 94Z" fill="#071824" fillOpacity=".8" stroke="#55CFCB" strokeOpacity=".65" strokeWidth="2"/>
        <path d="M320 94 488 191 320 290 152 191 320 94Z" fill="#8CFFF1" fillOpacity=".13"/>
        <path d="M152 191 320 290V483L152 386V191Z" fill="#0B3445" fillOpacity=".75"/><path d="M488 191 320 290V483L488 386V191Z" fill="#0A2233" fillOpacity=".85"/>
        <path d="M320 135 454 213V366L320 444 186 366V213L320 135Z" stroke="#A3FFF2" strokeOpacity=".65" strokeWidth="2"/>
        <path d="M320 174 420 232V347L320 405 220 347V232L320 174Z" fill="url(#aw-glass)" stroke="#76E7E0" strokeWidth="2"/>
        <path d="M320 174 420 232 320 290 220 232 320 174Z" fill="#8CFFF1" fillOpacity=".15"/>
        <path d="M220 232 320 290V405L220 347V232Z" fill="#0E4C5C" fillOpacity=".55"/><path d="M420 232 320 290V405L420 347V232Z" fill="#0A3045" fillOpacity=".65"/>
        <ellipse cx="320" cy="292" rx="104" ry="122" fill="url(#aw-light)"/>
        <circle cx="320" cy="286" r="44" fill="#8DFFF1" fillOpacity=".13" stroke="#B6FFF5" strokeOpacity=".8"/><circle cx="320" cy="286" r="26" fill="#5DE2D9" fillOpacity=".2" stroke="#D2FFF7"/><circle cx="320" cy="286" r="8" fill="#D6FFF8"/>
        <path d="M320 58V174M520 174 420 232M520 405 420 347M320 520V405M120 405 220 347M120 174 220 232" stroke="#B8FFF4" strokeOpacity=".75" strokeWidth="2"/>
        <path d="M320 58 320 94M520 174 488 191M520 405 488 386M320 520 320 483M120 405 152 386M120 174 152 191" stroke="#D0FFF8" strokeWidth="3"/>
        <path d="M152 386 320 483 488 386M186 366 320 444 454 366" stroke="#66E0DC" strokeOpacity=".65"/><path d="M320 290V483" stroke="#A5FFF3" strokeOpacity=".4" strokeDasharray="4 8"/>
      </svg>
      <span className="aw-aperture__tag aw-aperture__tag--one"><i>01</i> ESTRATEGIA</span><span className="aw-aperture__tag aw-aperture__tag--two"><i>02</i> DISEÑO</span><span className="aw-aperture__tag aw-aperture__tag--three"><i>03</i> TECNOLOGÍA</span>
    </motion.div>
    <div className="aw-aperture__foot"><span>DISEÑADA PARA EVOLUCIONAR</span><span>ARTIWEBSITE — 2026</span></div>
  </div>;
}

export default function Hero({onOpenBrief}:HeroProps) {
  const reduced=useReducedMotion();
  return <section id="aw-top" className="aw-hero aw-hero--scene relative isolate overflow-hidden">
    <div aria-hidden="true" className="aw-hero__ambient"/><div aria-hidden="true" className="aw-hero__grid"/>
    <div className="aw-container aw-hero__inner">
      <div className="aw-hero__eyebrow"><span className="aw-hero__eyebrow-mark"/>ESTUDIO TECNOLÓGICO <span className="aw-hero__eyebrow-divider">/</span> ESTRATEGIA · SOFTWARE · AUTOMATIZACIÓN</div>
      <div className="aw-hero__layout"><div className="aw-hero__copy">
        <motion.div className="aw-hero__kicker" initial={reduced?false:{opacity:0,x:-14}} animate={{opacity:1,x:0}} transition={{duration:.45}}>NO ES SOLO DIGITAL. <i/> ES LO QUE HACES POSIBLE.</motion.div>
        <motion.h1 className="aw-hero__title" initial={reduced?false:'hidden'} animate="visible" variants={{hidden:{},visible:{transition:{staggerChildren:.1,delayChildren:.08}}}}>
          <span className="aw-hero__title-line"><motion.span variants={{hidden:{opacity:0,y:38},visible:{opacity:1,y:0}}} transition={{duration:.7,ease:[.2,.8,.2,1]}}>Ideas que</motion.span></span>
          <span className="aw-hero__title-line"><motion.span variants={{hidden:{opacity:0,y:38},visible:{opacity:1,y:0}}} transition={{duration:.75,ease:[.2,.8,.2,1]}}>se vuelven</motion.span></span>
          <span className="aw-hero__title-line"><motion.span className="aw-hero__title-accent" variants={{hidden:{opacity:0,y:38},visible:{opacity:1,y:0}}} transition={{duration:.8,ease:[.2,.8,.2,1]}}>sistemas.</motion.span></span>
        </motion.h1>
        <motion.p className="aw-hero__description" initial={reduced?false:{opacity:0,y:16}} animate={{opacity:1,y:0}} transition={{duration:.55,delay:.38}}>Creamos experiencias web, software y automatizaciones que conectan las piezas de tu negocio. Menos fricción operativa. Más capacidad para avanzar.</motion.p>
        <motion.div className="aw-hero__actions" initial={reduced?false:{opacity:0,y:14}} animate={{opacity:1,y:0}} transition={{duration:.5,delay:.5}}><a href="#servicios" className="aw-hero__primary">Explorar soluciones <ArrowUpRight size={17}/></a><button type="button" onClick={()=>onOpenBrief('web')} className="aw-hero__secondary">Cuéntanos tu proyecto</button></motion.div>
        <motion.div className="aw-hero__assurance" initial={reduced?false:{opacity:0}} animate={{opacity:1}} transition={{duration:.5,delay:.7}}><ShieldCheck size={15}/> Tecnología diseñada alrededor de tu negocio</motion.div>
      </div><motion.div className="aw-hero__visual" initial={reduced?false:{opacity:0,scale:.96}} animate={{opacity:1,scale:1}} transition={{duration:.85,ease:[.2,.8,.2,1],delay:.12}}><ApertureScene/></motion.div></div>
      <div className="aw-hero__capabilities"><div><span>01</span><b>EXPERIENCIAS DIGITALES</b><small>Webs que comunican y convierten.</small></div><div><span>02</span><b>SISTEMAS A MEDIDA</b><small>Herramientas que resuelven tareas reales.</small></div><div><span>03</span><b>OPERACIONES INTELIGENTES</b><small>Procesos conectados y automatizados.</small></div></div>
    </div>
    <div className="aw-container aw-hero__bottom"><span>ESTRATEGIA CLARA. TECNOLOGÍA CON PROPÓSITO.</span><a href="#servicios">DESCUBRIR EL ESTUDIO <ArrowDown size={13}/></a></div>
  </section>;
}
