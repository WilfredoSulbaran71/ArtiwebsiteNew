import React, { useRef } from 'react';
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useMotionValue, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface HeroProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

function DigitalCity() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [5, -5]), { stiffness: 90, damping: 22 });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-7, 7]), { stiffness: 90, damping: 22 });
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ['start end', 'end start'] });
  const scroll = useSpring(scrollYProgress, { stiffness: 75, damping: 25, mass: .35 });
  const cityY = useTransform(scroll, [0, 1], [34, -28]);
  const platformY = useTransform(scroll, [0, 1], [18, -12]);
  const glowY = useTransform(scroll, [0, 1], [50, -30]);

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || event.pointerType === 'touch') return;
    const rect = event.currentTarget.getBoundingClientRect();
    pointerX.set((event.clientX - rect.left) / rect.width - .5);
    pointerY.set((event.clientY - rect.top) / rect.height - .5);
  };
  const resetPointer = () => { pointerX.set(0); pointerY.set(0); };

  return (
    <div
      ref={sceneRef}
      className="aw-city"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
      aria-label="Representación tridimensional de un ecosistema tecnológico conectado"
    >
      <div className="aw-city__topline"><span>ARTIWEBSITE / DIGITAL STUDIO</span><span>IDEAS INTO SYSTEMS <i /></span></div>
      <motion.div className="aw-city__composition" style={reduceMotion ? undefined : { rotateX, rotateY }}>
        <motion.div className="aw-city__halo" style={reduceMotion ? undefined : { y: glowY }} />
        <div className="aw-city__orbit aw-city__orbit--one" />
        <div className="aw-city__orbit aw-city__orbit--two" />
        <motion.div className="aw-city__skyline" style={reduceMotion ? undefined : { y: cityY }}>
          <div className="aw-tower aw-tower--one"><i /><i /><i /><i /><i /></div>
          <div className="aw-tower aw-tower--two"><i /><i /><i /><i /><i /><i /><i /></div>
          <div className="aw-tower aw-tower--three"><i /><i /><i /><i /><i /><i /></div>
          <div className="aw-tower aw-tower--four"><i /><i /><i /><i /></div>
          <div className="aw-tower aw-tower--five"><i /><i /><i /><i /><i /></div>
          <div className="aw-city__spine" />
        </motion.div>
        <motion.div className="aw-city__platform" style={reduceMotion ? undefined : { y: platformY }}>
          <span className="aw-city__platform-ring aw-city__platform-ring--back" />
          <span className="aw-city__platform-core" />
          <span className="aw-city__platform-ring aw-city__platform-ring--front" />
          <span className="aw-city__platform-light" />
        </motion.div>
        <div className="aw-city__particles"><i /><i /><i /><i /><i /><i /></div>
        <div className="aw-city__label aw-city__label--web"><b>01</b><span>EXPERIENCIAS WEB</span></div>
        <div className="aw-city__label aw-city__label--flow"><b>02</b><span>PROCESOS CONECTADOS</span></div>
        <div className="aw-city__label aw-city__label--software"><b>03</b><span>SOFTWARE ÚTIL</span></div>
      </motion.div>
      <div className="aw-city__footer"><span>ESTRATEGIA</span><i /><span>DISEÑO</span><i /><span>TECNOLOGÍA</span><b>AW — 2026</b></div>
    </div>
  );
}

export default function Hero({ onOpenBrief }: HeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="aw-top" className="aw-hero aw-hero--scene relative isolate overflow-hidden">
      <div aria-hidden="true" className="aw-hero__ambient" />
      <div aria-hidden="true" className="aw-hero__grid" />
      <div className="aw-container aw-hero__inner">
        <motion.div className="aw-hero__eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .5 }}>
          <span className="aw-hero__eyebrow-mark" />
          ESTUDIO TECNOLÓGICO <span className="aw-hero__eyebrow-divider">/</span> ESTRATEGIA · SOFTWARE · AUTOMATIZACIÓN
        </motion.div>
        <div className="aw-hero__layout">
          <div className="aw-hero__copy">
            <motion.h1 className="aw-hero__title" initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .12, delayChildren: .08 } } }}>
              <span className="aw-hero__title-line"><motion.span variants={{ hidden: { opacity: 0, y: 48 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .8, ease: [.2,.8,.2,1] }}>Diseñamos</motion.span></span>
              <span className="aw-hero__title-line"><motion.span variants={{ hidden: { opacity: 0, y: 48 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .82, ease: [.2,.8,.2,1] }}>el futuro</motion.span></span>
              <span className="aw-hero__title-line"><motion.span className="aw-hero__title-accent" variants={{ hidden: { opacity: 0, y: 48 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .86, ease: [.2,.8,.2,1] }}>digital.</motion.span></span>
            </motion.h1>
            <motion.p className="aw-hero__description" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, delay: .42 }}>
              Convertimos ideas en experiencias web, software y procesos inteligentes. Tecnología conectada para que tu negocio avance con claridad, eficiencia y control.
            </motion.p>
            <motion.div className="aw-hero__actions" initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .6, delay: .55 }}>
              <a href="#servicios" className="aw-hero__primary">Explorar soluciones <ArrowUpRight size={17} /></a>
              <button type="button" onClick={() => onOpenBrief('web')} className="aw-hero__secondary">Cuéntanos tu proyecto</button>
            </motion.div>
            <motion.div className="aw-hero__assurance" initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: .6, delay: .8 }}>
              <ShieldCheck size={15} /> Tecnología diseñada alrededor de tu negocio
            </motion.div>
          </div>
          <motion.div className="aw-hero__visual" initial={reduceMotion ? false : { opacity: 0, scale: .94, x: 24 }} animate={{ opacity: 1, scale: 1, x: 0 }} transition={{ duration: 1, ease: [.2,.8,.2,1], delay: .2 }}>
            <DigitalCity />
          </motion.div>
        </div>
      </div>
      <div className="aw-container aw-hero__bottom">
        <span>UN ESTUDIO TECNOLÓGICO PARA NEGOCIOS EN EVOLUCIÓN</span>
        <a href="#servicios">DESCUBRIR EL ESTUDIO <ArrowDown size={13} /></a>
      </div>
    </section>
  );
}
