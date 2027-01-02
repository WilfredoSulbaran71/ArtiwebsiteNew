import React, { useRef } from 'react';
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface HeroProps { onOpenBrief: (type: 'web' | 'auto') => void; }

function ApertureScene() {
  return <div className="aw-aperture aw-aperture--image" role="img" aria-label="Escultura tridimensional de arquitectura digital luminosa que representa los sistemas conectados de Artiwebsite">
    <div className="aw-aperture__image-glow" />
    <svg className="aw-aperture__image-art" viewBox="0 0 760 650" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <defs>
        <linearGradient id="aw-cube-glass" x1="180" y1="80" x2="590" y2="560" gradientUnits="userSpaceOnUse"><stop stopColor="#D8FFFA" stopOpacity=".88"/><stop offset=".34" stopColor="#66E0DC" stopOpacity=".42"/><stop offset="1" stopColor="#123746" stopOpacity=".12"/></linearGradient>
        <linearGradient id="aw-cube-edge" x1="170" y1="90" x2="600" y2="550" gradientUnits="userSpaceOnUse"><stop stopColor="#D9FFFA"/><stop offset=".5" stopColor="#66E0DC"/><stop offset="1" stopColor="#1C8F91"/></linearGradient>
        <radialGradient id="aw-cube-core"><stop stopColor="#E4FFFA"/><stop offset=".22" stopColor="#66E0DC" stopOpacity=".9"/><stop offset="1" stopColor="#1C8F91" stopOpacity="0"/></radialGradient>
        <filter id="aw-cube-blur" x="30" y="0" width="700" height="650" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="26"/></filter>
        <filter id="aw-cube-shadow" x="70" y="25" width="620" height="600" filterUnits="userSpaceOnUse"><feGaussianBlur stdDeviation="9"/></filter>
      </defs>
      <ellipse cx="382" cy="340" rx="250" ry="230" fill="#35C9C4" fillOpacity=".22" filter="url(#aw-cube-blur)"/>
      <g opacity=".95" stroke="url(#aw-cube-edge)" strokeWidth="2">
        <path d="M380 70 550 168V365L380 463 210 365V168L380 70Z" fill="url(#aw-cube-glass)" fillOpacity=".16"/>
        <path d="M380 70V267M550 168 380 267 210 168M550 365 380 463 210 365M380 267V463"/>
        <path d="M380 117 508 191V340L380 414 252 340V191L380 117Z" fill="#66E0DC" fillOpacity=".08"/>
        <path d="M380 117V266M508 191 380 266 252 191M508 340 380 414 252 340"/>
        <path d="M380 165 466 215V315L380 365 294 315V215L380 165Z" fill="url(#aw-cube-glass)" fillOpacity=".28"/>
        <path d="M380 165V265M466 215 380 265 294 215M466 315 380 365 294 315"/>
      </g>
      <g stroke="#B9FFF5" strokeOpacity=".8" strokeWidth="2">
        <path d="M210 168 252 191 294 215M550 168 508 191 466 215M210 365 252 340 294 315M550 365 508 340 466 315"/>
        <path d="M380 70 380 117 380 165M380 463 380 414 380 365"/>
      </g>
      <circle cx="380" cy="265" r="115" fill="url(#aw-cube-core)" opacity=".7"/>
      <circle cx="380" cy="265" r="38" fill="#66E0DC" fillOpacity=".15" stroke="#D8FFFA" strokeOpacity=".9" strokeWidth="2"/>
      <circle cx="380" cy="265" r="13" fill="#E4FFFA"/>
      <g fill="#BFFFF7">
        <circle cx="380" cy="70" r="5"/><circle cx="550" cy="168" r="5"/><circle cx="550" cy="365" r="5"/><circle cx="380" cy="463" r="5"/><circle cx="210" cy="365" r="5"/><circle cx="210" cy="168" r="5"/>
      </g>
      <g opacity=".75" stroke="#66E0DC" strokeWidth="2">
        <path d="M120 520C230 465 530 465 642 520"/><path d="M150 540C260 490 500 490 610 540"/>
      </g>
      <ellipse cx="380" cy="532" rx="245" ry="28" fill="#66E0DC" fillOpacity=".12" filter="url(#aw-cube-shadow)"/>
      <ellipse cx="380" cy="520" rx="245" ry="30" stroke="#66E0DC" strokeOpacity=".75" strokeWidth="3"/>
      <ellipse cx="380" cy="520" rx="190" ry="18" stroke="#BFFFF7" strokeOpacity=".5"/>
      <path d="M135 520V542C135 558 245 574 380 574S625 558 625 542V520" stroke="#1C8F91" strokeWidth="4" strokeOpacity=".75"/>
    </svg>
    <div className="aw-aperture__image-label"><span>ARQUITECTURA DIGITAL</span><i/> <span>SISTEMAS CONECTADOS</span></div>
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
          <span className="aw-hero__title-line"><motion.span variants={{hidden:{opacity:0,y:38},visible:{opacity:1,y:0}}} transition={{duration:.7,ease:[.2,.8,.2,1]}}>Ideas que se</motion.span></span>
          <span className="aw-hero__title-line"><motion.span className="aw-hero__title-accent" variants={{hidden:{opacity:0,y:38},visible:{opacity:1,y:0}}} transition={{duration:.8,ease:[.2,.8,.2,1]}}>vuelven sistemas.</motion.span></span>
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
