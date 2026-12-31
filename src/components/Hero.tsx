import React, { useRef } from 'react';
import { ArrowDown, ArrowUpRight, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion, useScroll, useSpring, useTransform } from 'motion/react';

interface HeroProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

function SystemScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: sceneRef,
    offset: ['start end', 'end start'],
  });
  const easedProgress = useSpring(scrollYProgress, { stiffness: 90, damping: 24, mass: 0.25 });
  const backY = useTransform(easedProgress, [0, 1], [22, -24]);
  const middleY = useTransform(easedProgress, [0, 1], [10, -12]);
  const frontY = useTransform(easedProgress, [0, 1], [-8, 18]);
  const signalX = useTransform(easedProgress, [0, 1], ['-18%', '18%']);

  return (
    <div ref={sceneRef} className="aw-system-scene" aria-label="Cómo conectamos presencia digital, procesos y software">
      <div className="aw-system-scene__heading">
        <span>UNA ARQUITECTURA CONECTADA</span>
        <span>WEB <i /> PROCESOS <i /> SOFTWARE</span>
      </div>

      <div className="aw-system-scene__stage">
        <div className="aw-system-scene__axis" aria-hidden="true">
          <span>EXPERIENCIA</span><span>OPERACIÓN</span><span>PRODUCTO</span>
        </div>

        <motion.div className="aw-system-layer aw-system-layer--web" style={{ y: reduceMotion ? 0 : backY }} initial={reduceMotion ? false : { opacity: 0, x: -34, rotateY: 12 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ duration: .8, ease: [.2,.8,.2,1], delay: .12 }}>
          <div className="aw-system-layer__head"><span>01 / PRESENCIA DIGITAL</span><span className="aw-system-layer__index">WEB</span></div>
          <div className="aw-web-fragment">
            <div className="aw-web-fragment__nav"><b>AW.</b><span /><span /><span /></div>
            <div className="aw-web-fragment__body"><div className="aw-web-fragment__copy"><i /><i /><i /></div><div className="aw-web-fragment__image"><span /></div></div>
          </div>
          <div className="aw-system-layer__foot">Experiencias que conectan con tus clientes</div>
        </motion.div>

        <motion.div className="aw-system-layer aw-system-layer--flow" style={{ y: reduceMotion ? 0 : middleY }} initial={reduceMotion ? false : { opacity: 0, x: 28, rotateY: -10 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ duration: .82, ease: [.2,.8,.2,1], delay: .24 }}>
          <div className="aw-system-layer__head"><span>02 / OPERACIÓN</span><span className="aw-system-layer__index">FLOW</span></div>
          <div className="aw-flow-fragment">
            <div className="aw-flow-fragment__step"><b>ENTRADA</b><span>Solicitud</span></div>
            <div className="aw-flow-fragment__connector"><i /></div>
            <div className="aw-flow-fragment__step aw-flow-fragment__step--active"><b>PROCESO</b><span>Automatización</span></div>
            <div className="aw-flow-fragment__connector"><i /></div>
            <div className="aw-flow-fragment__step"><b>ACCIÓN</b><span>Seguimiento</span></div>
          </div>
          <div className="aw-system-layer__foot">Procesos que trabajan de forma coordinada</div>
        </motion.div>

        <motion.div className="aw-system-layer aw-system-layer--product" style={{ y: reduceMotion ? 0 : frontY }} initial={reduceMotion ? false : { opacity: 0, x: 36, rotateY: -12 }} animate={{ opacity: 1, x: 0, rotateY: 0 }} transition={{ duration: .84, ease: [.2,.8,.2,1], delay: .36 }}>
          <div className="aw-system-layer__head"><span>03 / PRODUCTO DIGITAL</span><span className="aw-system-layer__index">APP</span></div>
          <div className="aw-product-fragment">
            <div className="aw-product-fragment__rail"><i /><i /><i /><i /></div>
            <div className="aw-product-fragment__content"><b>Panel de control</b><span>Información organizada</span><div className="aw-product-fragment__rows"><i /><i /><i /></div></div>
          </div>
          <div className="aw-system-layer__foot">Software diseñado para necesidades reales</div>
        </motion.div>

        <motion.div className="aw-system-scene__signal" style={reduceMotion ? undefined : { x: signalX }} aria-hidden="true">
          <span /><span /><span />
        </motion.div>
      </div>

      <div className="aw-system-scene__caption">
        <span>DE CAPACIDADES AISLADAS</span>
        <b> A UN SISTEMA QUE TRABAJA EN CONJUNTO </b>
        <span>ARTIWEBSITE / 2026</span>
      </div>
    </div>
  );
}

export default function Hero({ onOpenBrief }: HeroProps) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="aw-top" className="aw-hero relative isolate overflow-hidden border-b border-white/[.06]">
      <div aria-hidden="true" className="aw-hero__ambient" />
      <div aria-hidden="true" className="aw-hero__grid" />

      <div className="aw-container aw-hero__inner">
        <motion.div className="aw-hero__eyebrow" initial={reduceMotion ? false : { opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .45, ease: 'easeOut' }}>
          <span className="aw-hero__eyebrow-mark" />
          ESTUDIO TECNOLÓGICO <span className="aw-hero__eyebrow-divider">/</span> ESTRATEGIA · SOFTWARE · AUTOMATIZACIÓN
        </motion.div>

        <motion.h1 className="aw-hero__title" initial={reduceMotion ? false : 'hidden'} animate="visible" variants={{ hidden: {}, visible: { transition: { staggerChildren: .11, delayChildren: .08 } } }}>
          <span className="aw-hero__title-line"><motion.span variants={{ hidden: { opacity: 0, y: 42 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .72, ease: [.2,.8,.2,1] }}>Tecnología que convierte</motion.span></span>
          <span className="aw-hero__title-line"><motion.span variants={{ hidden: { opacity: 0, y: 42 }, visible: { opacity: 1, y: 0 } }} transition={{ duration: .78, ease: [.2,.8,.2,1] }}>ideas en <em>ventajas reales.</em></motion.span></span>
        </motion.h1>

        <div className="aw-hero__lower">
          <motion.div className="aw-hero__intro" initial={reduceMotion ? false : { opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .65, ease: [.2,.8,.2,1], delay: .42 }}>
            <p>Diseñamos experiencias digitales, desarrollamos software y conectamos procesos con automatización e IA. Tecnología útil, pensada para que tu negocio avance con claridad y control.</p>
            <div className="aw-hero__actions">
              <a href="#servicios" className="aw-hero__primary">Explorar soluciones <ArrowUpRight size={17} /></a>
              <button type="button" onClick={() => onOpenBrief('web')} className="aw-hero__secondary">Cuéntanos tu proyecto</button>
            </div>
            <div className="aw-hero__assurance"><ShieldCheck size={15} /> Tecnología diseñada alrededor de tu negocio</div>
          </motion.div>

          <motion.div className="aw-hero__visual" initial={reduceMotion ? false : { opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .85, ease: [.2,.8,.2,1], delay: .25 }}>
            <SystemScene />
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
