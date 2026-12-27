import React, { useEffect, useRef } from 'react';
import { ArrowRight, ArrowUpRight, ChevronRight, Globe, Workflow, LayoutGrid, Server } from 'lucide-react';

interface HeroProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

export default function Hero({ onOpenBrief }: HeroProps) {
  const heroRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    const reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    let ticking = false;
    const updateProgress = () => {
      ticking = false;
      const rect = el.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, -rect.top / Math.max(rect.height, 1)));
      el.style.setProperty('--sc-p', p.toFixed(3));
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProgress);
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const stats = [
    { value: '95%', label: 'Retención de clientes' },
    { value: '75+', label: 'Proyectos realizados' },
    { value: '10+ Años', label: 'Liderando soluciones' },
  ];

  return (
    <header
      ref={heroRef}
      id="aw-top"
      className="relative py-14 md:py-22 overflow-hidden"
      style={{
        background:
          'radial-gradient(62% 70% at 78% 18%, rgba(46, 111, 115, 0.42), transparent 68%), radial-gradient(48% 55% at 15% 85%, rgba(198, 96, 31, 0.14), transparent 70%), linear-gradient(165deg, #0A0F14 0%, #092628 55%, #0A0F14 100%)',
      }}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-20 w-[540px] h-[540px] rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(127, 179, 184, 0.16) 0%, transparent 65%)',
          transform: 'translate3d(0, calc(var(--sc-p, 0) * 48px), 0)',
        }}
      />

      <div className="max-w-[1180px] mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">

          {/* Left Column */}
          <div className="lg:col-span-7 text-left">
            <div className="inline-flex items-center gap-2 sm:gap-2.5 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#0F3D3E]/75 border border-[#7FB3B8]/30 font-mono text-[11px] sm:text-xs font-medium text-[#7FB3B8] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#7FB3B8] shadow-[0_0_0_4px_rgba(127,179,184,0.2)] shrink-0" />
              <span>Emprendimiento Digital • Latinoamérica</span>
            </div>

            <h1 className="font-display font-bold text-[2.45rem] sm:text-[3.35rem] lg:text-[4.2rem] text-[#F7F9FA] tracking-[-0.03em] leading-[1.04] max-w-[14ch] mb-6">
              Tu presencia digital, <span className="text-[#7FB3B8]">potenciada con IA.</span>
            </h1>

            <p className="text-[#EADCC8]/90 text-base sm:text-[17px] leading-[1.65] max-w-[54ch] mb-8">
              En <strong className="text-[#F7F9FA] font-semibold">Artiwebsite</strong> diseñamos, automatizamos y construimos soluciones digitales de alto impacto que impulsan tu negocio. Desde plataformas web estratégicas hasta integraciones operativas inteligentes.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 mb-11">
              <a
                href="#servicios"
                className="px-6 py-3.5 bg-[#7FB3B8] hover:bg-[#96C5C9] text-[#0A0F14] font-display font-bold rounded-full text-sm inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97]"
              >
                Explorar Servicios <ArrowRight size={16} />
              </a>
              <a
                href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20desde%20Artiwebsite%20para%20solicitar%20asesor%C3%ADa."
                target="_blank"
                rel="noreferrer"
                className="px-6 py-3.5 bg-[#A54B14] hover:bg-[#C6601F] text-white font-display font-bold rounded-full text-sm inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97]"
              >
                Agendar Consultoría
              </a>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-7 border-t border-[#7FB3B8]/18">
              {stats.map(stat => (
                <div key={stat.label}>
                  <span className="block font-display font-bold text-[#F7F9FA] text-xl sm:text-2xl lg:text-[28px] tracking-tight leading-none aw-tabular">
                    {stat.value}
                  </span>
                  <span className="block text-xs sm:text-[13px] text-[#A9C2C6] mt-1.5 leading-snug">
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Interactive Console */}
          <div className="lg:col-span-5 relative w-full">
            <div
              className="w-full bg-[#0F3D3E]/42 border border-[#7FB3B8]/25 rounded-[20px] p-5 sm:p-6 backdrop-blur-xl shadow-[0_28px_60px_rgba(0,0,0,0.45)]"
              style={{ transform: 'translate3d(0, calc(var(--sc-p, 0) * -22px), 0)' }}
            >
              <div className="flex items-center justify-between border-b border-[#7FB3B8]/16 pb-3.5 mb-4">
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#C6601F]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#EADCC8]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#7FB3B8]" />
                </div>
                <span className="font-mono text-[11px] text-[#7FB3B8]">Artiwork Flow v2.5</span>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => onOpenBrief('web')}
                  className="w-full p-3.5 rounded-2xl bg-[#0A0F14]/75 border border-[#7FB3B8]/16 hover:border-[#7FB3B8] hover:bg-[#0F3D3E]/65 flex items-center gap-3.5 text-left transition-all duration-150 cursor-pointer group active:scale-[0.985]"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#2E6F73]/35 text-[#7FB3B8] flex items-center justify-center shrink-0">
                    <Globe size={18} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-[15px] font-semibold text-[#F7F9FA]">Diseño Web Profesional</span>
                    <span className="block font-mono text-[11px] text-[#A9C2C6] mt-0.5">Sitios, Landing Pages &amp; SEO</span>
                  </span>
                  <ChevronRight size={16} className="text-[#7FB3B8] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>

                <button
                  type="button"
                  onClick={() => onOpenBrief('auto')}
                  className="w-full p-3.5 rounded-2xl bg-[#0A0F14]/75 border border-[#7FB3B8]/16 hover:border-[#7FB3B8] hover:bg-[#0F3D3E]/65 flex items-center gap-3.5 text-left transition-all duration-150 cursor-pointer group active:scale-[0.985]"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#C6601F]/22 text-[#F4A672] flex items-center justify-center shrink-0">
                    <Workflow size={18} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-[15px] font-semibold text-[#F7F9FA]">Automatización Make / n8n</span>
                    <span className="block font-mono text-[11px] text-[#A9C2C6] mt-0.5">Ahorro de horas y flujos inteligentes</span>
                  </span>
                  <ChevronRight size={16} className="text-[#7FB3B8] shrink-0 transition-transform duration-150 group-hover:translate-x-0.5" />
                </button>

                <a
                  href="https://ariwebsite-portfolio-118095867253.europe-west2.run.app/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full p-3.5 rounded-2xl bg-[#0A0F14]/75 border border-[#7FB3B8]/16 hover:border-[#7FB3B8] hover:bg-[#0F3D3E]/65 flex items-center gap-3.5 text-left transition-all duration-150 group"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#2E6F73]/35 text-[#7FB3B8] flex items-center justify-center shrink-0">
                    <LayoutGrid size={18} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-[15px] font-semibold text-[#F7F9FA]">SaaS Solutions</span>
                    <span className="block font-mono text-[11px] text-[#A9C2C6] mt-0.5">Secret Keeper, Profesionalink, Velospin</span>
                  </span>
                  <ArrowUpRight size={16} className="text-[#7FB3B8] shrink-0" />
                </a>

                <a
                  href="https://celeryhost.com/"
                  target="_blank"
                  rel="noreferrer"
                  className="w-full p-3.5 rounded-2xl bg-[#0A0F14]/75 border border-[#7FB3B8]/16 hover:border-[#7FB3B8] hover:bg-[#0F3D3E]/65 flex items-center gap-3.5 text-left transition-all duration-150 group"
                >
                  <span className="w-9 h-9 rounded-xl bg-[#2E6F73]/35 text-[#7FB3B8] flex items-center justify-center shrink-0">
                    <Server size={18} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-[15px] font-semibold text-[#F7F9FA]">CeleryHost Alliance</span>
                    <span className="block font-mono text-[11px] text-[#A9C2C6] mt-0.5">Bases optimizadas de hosting &amp; n8n</span>
                  </span>
                  <ArrowUpRight size={16} className="text-[#7FB3B8] shrink-0" />
                </a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </header>
  );
}
