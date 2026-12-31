import React from 'react';
import { ArrowDown, ArrowUpRight, Bot, Code2, Layers3, Network, ShieldCheck, Sparkles } from 'lucide-react';

interface HeroProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

export default function Hero({ onOpenBrief }: HeroProps) {
  return (
    <section id="aw-top" className="relative isolate overflow-hidden border-b border-white/[.06]">
      <div aria-hidden="true" className="aw-grid pointer-events-none absolute inset-0 -z-10 opacity-70"/>
      <div aria-hidden="true" className="pointer-events-none absolute -right-48 top-[-10rem] -z-10 h-[38rem] w-[38rem] rounded-full bg-[#1a9c9b]/15 blur-[110px]"/>
      <div aria-hidden="true" className="pointer-events-none absolute left-[-16rem] top-[24rem] -z-10 h-[28rem] w-[28rem] rounded-full bg-[#286c83]/10 blur-[100px]"/>

      <div className="aw-container grid min-h-[690px] items-center gap-14 py-20 lg:grid-cols-[1.04fr_.96fr] lg:py-24">
        <div className="relative z-10">
          <div className="aw-eyebrow mb-7">Estrategia · Software · Inteligencia artificial</div>
          <h1 className="max-w-[760px] font-display text-[clamp(2.8rem,6.1vw,5.45rem)] font-extrabold leading-[.99] tracking-[-.065em] text-[#f3f8f8]">
            Tecnología que convierte ideas en <span className="text-[#66e0dc]">ventajas reales.</span>
          </h1>
          <p className="mt-7 max-w-[570px] text-[16px] leading-[1.85] text-[#a8b8bd] sm:text-[17px]">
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

        <div className="relative mx-auto w-full max-w-[540px] lg:ml-auto">
          <div aria-hidden="true" className="aw-pulse absolute left-[14%] top-[8%] h-3 w-3 rounded-full bg-[#66e0dc] shadow-[0_0_28px_8px_rgba(102,224,220,.25)]"/>
          <div aria-hidden="true" className="absolute bottom-[5%] right-[4%] h-28 w-28 rounded-full border border-[#66e0dc]/20"/>
          <div className="aw-glass aw-float relative overflow-hidden rounded-[28px] p-5 sm:p-7">
            <div className="flex items-center justify-between border-b border-white/[.08] pb-5">
              <div>
                <span className="font-mono text-[9px] uppercase tracking-[.2em] text-[#78949d]">Artiwebsite / digital lab</span>
                <h2 className="mt-1 font-display text-[17px] font-bold tracking-tight text-white">Ecosistema conectado</h2>
              </div>
              <span className="inline-flex items-center gap-2 rounded-full border border-[#66e0dc]/20 bg-[#66e0dc]/[.07] px-3 py-1.5 font-mono text-[9px] text-[#66e0dc]"><span className="h-1.5 w-1.5 rounded-full bg-[#66e0dc]"/> SYSTEM ONLINE</span>
            </div>

            <div className="relative my-7 flex min-h-[280px] items-center justify-center">
              <div className="absolute h-[250px] w-[250px] rounded-full border border-dashed border-[#66e0dc]/20"/>
              <div className="absolute h-[190px] w-[190px] rounded-full border border-[#66e0dc]/15"/>
              <div className="absolute h-[132px] w-[132px] rounded-full bg-[#66e0dc]/[.07] blur-xl"/>
              <div className="relative z-10 flex h-[112px] w-[112px] flex-col items-center justify-center rounded-[28px] border border-[#66e0dc]/35 bg-[#0d252b] shadow-[0_0_70px_rgba(62,203,198,.16)]">
                <Sparkles size={25} className="text-[#66e0dc]"/>
                <span className="mt-2 font-display text-[11px] font-extrabold tracking-[.12em] text-white">ARTI</span>
                <span className="font-mono text-[8px] tracking-[.2em] text-[#7da5aa]">CORE</span>
              </div>
              <div className="absolute left-[3%] top-[18%] flex items-center gap-2 rounded-xl border border-white/10 bg-[#111d25]/95 px-3 py-2.5 shadow-xl"><Code2 size={16} className="text-[#66e0dc]"/><span className="text-[10px] font-semibold text-[#dce8e9]">Desarrollo</span></div>
              <div className="absolute right-[1%] top-[22%] flex items-center gap-2 rounded-xl border border-white/10 bg-[#111d25]/95 px-3 py-2.5 shadow-xl"><Bot size={16} className="text-[#66e0dc]"/><span className="text-[10px] font-semibold text-[#dce8e9]">Inteligencia artificial</span></div>
              <div className="absolute bottom-[13%] left-[5%] flex items-center gap-2 rounded-xl border border-white/10 bg-[#111d25]/95 px-3 py-2.5 shadow-xl"><Network size={16} className="text-[#66e0dc]"/><span className="text-[10px] font-semibold text-[#dce8e9]">Automatización</span></div>
              <div className="absolute bottom-[9%] right-[4%] flex items-center gap-2 rounded-xl border border-white/10 bg-[#111d25]/95 px-3 py-2.5 shadow-xl"><Layers3 size={16} className="text-[#66e0dc]"/><span className="text-[10px] font-semibold text-[#dce8e9]">Plataformas</span></div>
              <svg aria-hidden="true" viewBox="0 0 500 280" className="pointer-events-none absolute inset-0 h-full w-full">
                <path d="M115 72 L195 112 M385 82 L305 115 M120 218 L198 170 M385 222 L305 170" stroke="rgba(102,224,220,.38)" strokeWidth="1.2" strokeDasharray="4 6" fill="none"/>
                <circle cx="195" cy="112" r="3" fill="#66e0dc"/><circle cx="305" cy="115" r="3" fill="#66e0dc"/><circle cx="198" cy="170" r="3" fill="#66e0dc"/><circle cx="305" cy="170" r="3" fill="#66e0dc"/>
              </svg>
            </div>

            <div className="grid grid-cols-3 gap-2 border-t border-white/[.08] pt-5">
              {[['01','Analizar'],['02','Diseñar'],['03','Construir']].map(([n,label]) => <div key={n} className="rounded-xl bg-white/[.035] px-3 py-3"><span className="font-mono text-[9px] text-[#66e0dc]">{n}</span><span className="mt-1 block text-[10px] font-semibold text-[#c5d3d5]">{label}</span></div>)}
            </div>
          </div>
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
