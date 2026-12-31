import React from 'react';
import { ArrowDown, ArrowUpRight, ShieldCheck, Layers3 } from 'lucide-react';

interface HeroProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

function ArchitectureVisual() {
  return (
    <div className="aw-architecture relative isolate">
      <div className="aw-architecture__topline">
        <span>AW / SYSTEMS STUDIO</span>
        <span className="aw-live"><i /> LIVE ENVIRONMENT</span>
      </div>

      <div className="aw-architecture__canvas">
        <div className="aw-architecture__coordinates" aria-hidden="true">
          <span>LAT 40° 25' 01.2&quot; N</span><span>SYS. 02 — 04</span>
        </div>
        <svg className="aw-architecture__drawing" viewBox="0 0 620 440" role="img" aria-label="Visualización abstracta de una arquitectura digital conectada">
          <defs>
            <linearGradient id="aw-plane-a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#2b8589" stopOpacity=".34"/><stop offset="1" stopColor="#10242c" stopOpacity=".08"/></linearGradient>
            <linearGradient id="aw-plane-b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#66e0dc" stopOpacity=".22"/><stop offset="1" stopColor="#16313a" stopOpacity=".04"/></linearGradient>
            <linearGradient id="aw-beam" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#66e0dc" stopOpacity="0"/><stop offset=".5" stopColor="#66e0dc"/><stop offset="1" stopColor="#66e0dc" stopOpacity="0"/></linearGradient>
            <filter id="aw-glow"><feGaussianBlur stdDeviation="7"/></filter>
          </defs>
          <g className="aw-architecture__grid" fill="none" stroke="#78b8b8" strokeOpacity=".13" strokeWidth="1">
            {Array.from({length:11},(_,i)=><path key={'v'+i} d={`M${65+i*49} 42 L${65+i*49} 395`}/>)}
            {Array.from({length:8},(_,i)=><path key={'h'+i} d={`M55 ${72+i*44} H565`}/>)}
          </g>
          <g fill="none" stroke="#66e0dc" strokeOpacity=".25" strokeWidth="1">
            <path d="M92 310 L250 220 L405 309 L247 399 Z"/>
            <path d="M92 284 L250 194 L405 283 L247 373 Z"/>
            <path d="M92 258 L250 168 L405 257 L247 347 Z"/>
            <path d="M92 232 L250 142 L405 231 L247 321 Z"/>
          </g>
          <path d="M108 225 L250 143 L388 223 L247 306 Z" fill="url(#aw-plane-a)" stroke="#66e0dc" strokeOpacity=".65"/>
          <path d="M145 225 L250 164 L352 223 L247 284 Z" fill="url(#aw-plane-b)" stroke="#91f2e9" strokeOpacity=".55"/>
          <path d="M182 225 L250 186 L315 224 L247 263 Z" fill="#66e0dc" fillOpacity=".09" stroke="#8bf0e8" strokeOpacity=".72"/>
          <path d="M247 143 V306 M108 225 L388 223 M145 225 L352 223" stroke="#66e0dc" strokeOpacity=".2" strokeDasharray="3 7"/>
          <g className="aw-architecture__nodes">
            <circle cx="250" cy="143" r="5" fill="#a5fff4"/><circle cx="108" cy="225" r="4" fill="#66e0dc"/><circle cx="388" cy="223" r="4" fill="#66e0dc"/>
            <circle cx="247" cy="306" r="4" fill="#66e0dc"/><circle cx="250" cy="164" r="3" fill="#a5fff4"/><circle cx="247" cy="263" r="3" fill="#a5fff4"/>
          </g>
          <g fill="none" stroke="#66e0dc" strokeWidth="1.2">
            <path d="M250 143 L250 77 L420 77 L466 105" strokeOpacity=".65"/>
            <path d="M108 225 L55 194 L55 126 L102 99" strokeOpacity=".55"/>
            <path d="M388 223 L480 275 L480 330 L430 358" strokeOpacity=".55"/>
            <path d="M247 306 L247 357 L160 407" strokeOpacity=".4"/>
          </g>
          <g fill="#9cefe8" fontFamily="monospace" fontSize="10" letterSpacing="1.5">
            <text x="426" y="67">ORCHESTRATION</text><text x="14" y="117">INPUT / DATA</text><text x="435" y="378">OUTPUT / SCALE</text><text x="83" y="414">FOUNDATION LAYER</text>
          </g>
          <g fill="none" stroke="#66e0dc" strokeOpacity=".7">
            <rect x="419" y="88" width="104" height="34" rx="4" fill="#0b1c23" fillOpacity=".9"/>
            <rect x="18" y="136" width="112" height="34" rx="4" fill="#0b1c23" fillOpacity=".9"/>
            <rect x="420" y="338" width="122" height="34" rx="4" fill="#0b1c23" fillOpacity=".9"/>
            <path d="M431 105h10m5 0h8m5 0h22M30 153h15m5 0h7m5 0h25M432 355h12m5 0h8m5 0h45" strokeWidth="2"/>
          </g>
          <path className="aw-architecture__scan" d="M45 218 H575" stroke="url(#aw-beam)" strokeWidth="2"/>
          <circle className="aw-architecture__signal" cx="250" cy="143" r="15" fill="none" stroke="#8ef5ec" strokeOpacity=".7"/>
        </svg>
        <div className="aw-architecture__tag aw-architecture__tag--left"><span>01</span> DIGITAL FOUNDATION</div>
        <div className="aw-architecture__tag aw-architecture__tag--right"><span>04</span> CONNECTED SYSTEMS</div>
      </div>

      <div className="aw-architecture__footer">
        <div><span className="aw-architecture__label">ARCHITECTURE STATUS</span><strong>Operational <i /></strong></div>
        <div><span className="aw-architecture__label">SYSTEM LAYERS</span><strong>04 <small>/ 04</small></strong></div>
        <div><span className="aw-architecture__label">DESIGN APPROACH</span><strong>Integrated</strong></div>
      </div>
      <div className="aw-architecture__index">FIG. 01 <span>INTELLIGENT DIGITAL INFRASTRUCTURE</span></div>
    </div>
  );
}

export default function Hero({ onOpenBrief }: HeroProps) {
  return (
    <section id="aw-top" className="relative isolate overflow-hidden border-b border-white/[.06]">
      <div aria-hidden="true" className="aw-grid pointer-events-none absolute inset-0 -z-10 opacity-70"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-[-10rem] -z-10 h-[38rem] w-[38rem] rounded-full bg-[#1a9c9b]/15 blur-[110px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute left-[-16rem] top-[24rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-[#286c83]/10 blur-[100px]"/>

      <div className="aw-container grid min-h-[710px] items-center gap-12 py-20 lg:grid-cols-[.94fr_1.06fr] lg:gap-10 lg:py-24">
        <div className="relative z-10 aw-hero-copy">
          <div className="aw-eyebrow mb-7">Estrategia · Software · Inteligencia artificial</div>
          <h1 className="max-w-[720px] font-display text-[clamp(2.8rem,5.8vw,5.25rem)] font-extrabold leading-[.99] tracking-[-.065em] text-[#f3f8f8]">
            Tecnología que convierte ideas en <span className="text-[#66e0dc]">ventajas reales.</span>
          </h1>
          <p className="mt-7 max-w-[550px] text-[16px] leading-[1.85] text-[#a8b8bd] sm:text-[17px]">
            Diseñamos experiencias digitales, desarrollamos software y conectamos procesos con automatización e IA. Soluciones pensadas para que tu negocio avance con claridad, control y capacidad de crecer.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <a href="#servicios" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#66e0dc] px-7 py-4 text-[13px] font-extrabold text-[#071114] shadow-[0_8px_32px_rgba(74,208,204,.16)] transition hover:-translate-y-0.5 hover:bg-[#8af0eb]">Explorar soluciones <ArrowUpRight size={16}/></a>
            <button type="button" onClick={() => onOpenBrief('web')} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[.025] px-7 py-4 text-[13px] font-semibold text-[#e5eeee] transition hover:border-[#66e0dc]/50 hover:bg-white/[.06]">Cuéntanos tu proyecto</button>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-x-7 gap-y-3 border-t border-white/[.09] pt-6 text-[11px] font-medium text-[#81959d]">
            <span className="inline-flex items-center gap-2"><ShieldCheck size={15} className="text-[#66e0dc]"/> Arquitectura orientada a seguridad</span>
            <span className="inline-flex items-center gap-2"><Layers3 size={15} className="text-[#66e0dc]"/> Soluciones integradas</span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[650px] lg:ml-auto aw-hero-visual">
          <ArchitectureVisual />
          <p className="mt-5 text-center font-mono text-[9px] uppercase tracking-[.18em] text-[#60777f]">Estrategia aplicada · Tecnología útil · Crecimiento sostenible</p>
        </div>
      </div>

      <div className="aw-container flex items-center justify-between border-t border-white/[.06] py-5">
        <span className="font-mono text-[9px] uppercase tracking-[.16em] text-[#627981]">Un estudio tecnológico para negocios en evolución</span>
        <a href="#servicios" className="inline-flex items-center gap-2 text-[10px] font-semibold text-[#8ba3a9] transition hover:text-[#66e0dc]">Descubrir más <ArrowDown size={13}/></a>
      </div>
    </section>
  );
}
