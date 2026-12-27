import React, { useState } from 'react';
import Reveal from './Reveal';
import { ArrowUpRight, Check, Globe, Workflow } from 'lucide-react';

interface ServicesProps {
  onOpenBrief: (type: 'web' | 'auto') => void;
}

export default function Services({ onOpenBrief }: ServicesProps) {
  const [selectedHostingIndex, setSelectedHostingIndex] = useState(1);

  const hostingPlans = [
    { name: 'Hosting Web Básico', specs: 'cPanel, SSL Gratis, Backups semanales', price: '$2.50/mes', url: 'https://celeryhost.com/' },
    { name: 'Instancia n8n Gestionada', specs: 'Ideal para automatizar, lista para usar', price: '$9.90/mes', url: 'https://celeryhost.com/n8n.html' },
    { name: 'Dominio .com / .net', specs: 'Registro inmediato, DNS seguro, Soporte ES', price: '$12.00/año', url: 'https://celeryhost.com/' }
  ];

  const saasApps = [
    {
      badge: 'Seguridad Cero-Conocimiento',
      warm: false,
      title: 'Secret Keeper',
      desc: 'Bóveda digital de contraseñas de alta seguridad. Cifrado simétrico AES-256 local en navegador, multi-empresa e intercambio de llaves de acceso en la nube.',
      bullets: ['Cifrado AES-256 local', 'Soporte PWA instalable', 'Alianzas sincronizadas'],
      url: 'https://secret-keeper-336541522630.europe-west1.run.app/',
    },
    {
      badge: 'Marca Personal',
      warm: true,
      title: 'Profesionalink',
      desc: 'Tu tarjeta de presentación digital interactiva premium. Centraliza tus redes, métodos de cobro, portafolio y contactos en un dominio rápido y visualmente memorable.',
      bullets: ['Link-in-bio ultra adaptable', 'Métricas de clics en tiempo real', 'Landing de contacto directa'],
      url: 'https://ais-pre-zwdthn4j4tyzwjiwpwu6cc-371536075499.europe-west3.run.app/#/profesionalink',
    },
    {
      badge: 'Centros Fitness & Spinning',
      warm: false,
      title: 'Velospin',
      desc: 'Motor de reservas y gestión financiera para gimnasios de Spinning y estudios de ciclismo indoor. Mapas interactivos de bicicletas, control de planes y pasarelas de pago.',
      bullets: ['Mapa de bicicletas interactivo', 'Gestión de cuotas automáticas', 'Notificaciones push móviles'],
      url: 'https://control-y-reserva-de-spinning-118095867253.europe-west2.run.app/',
    }
  ];

  return (
    <>
      {/* SECCIÓN 1: SERVICIOS PRINCIPALES (ARENA CÁLIDA) */}
      <section className="bg-[#F5EFE6] text-[#0A0F14] py-20 md:py-24" id="servicios">
        <div className="max-w-[1180px] mx-auto px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-7 mb-11">
            <h2 className="font-display font-bold text-3xl sm:text-[42px] leading-[1.08] tracking-[-0.025em] text-[#0F3D3E] max-w-[18ch]">
              Cuatro áreas. Un solo equipo.
            </h2>
            <p className="text-[#32484A] text-base leading-relaxed max-w-[44ch]">
              Te acompañamos en cada etapa de tu transformación digital, desde dar vida a tu marca en la web hasta optimizar tus flujos internos y hospedar tus sistemas.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Web Design */}
            <Reveal delay={1}>
              <article className="h-full bg-[#FAF6F0] border border-[#0F3D3E]/16 hover:border-[#2E6F73] rounded-[18px] p-7 sm:p-9 flex flex-col justify-between gap-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(15,61,62,0.10)]" id="service-card-web">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="w-12 h-12 rounded-[14px] bg-[#0F3D3E] text-[#EADCC8] flex items-center justify-center">
                      <Globe size={22} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#2E6F73]">01 / WEB &amp; SEO</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#0A0F14] tracking-tight mt-5 mb-2.5">
                    Diseño y Desarrollo Web
                  </h3>
                  <p className="text-[#32484A] text-[15px] leading-relaxed mb-5">
                    Diseñamos portales corporativos, e-commerces y páginas OnePage rápidas, seguras y altamente responsivas. Optimizadas para SEO que convierten visitas en llamadas y ventas.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['OnePage', 'Corporativos', 'E-commerce', 'SEO Optimizados', 'Formularios Firestore'].map(tag => (
                      <span key={tag} className="font-mono text-xs px-3 py-1 rounded-full bg-[#EADCC8] text-[#0F3D3E] font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-5 border-t border-[#0F3D3E]/14">
                  <button
                    type="button"
                    onClick={() => onOpenBrief('web')}
                    className="px-6 py-3 bg-[#0F3D3E] hover:bg-[#2E6F73] text-[#F7F9FA] font-display font-bold text-sm rounded-full transition-all duration-150 active:scale-[0.97] cursor-pointer"
                    id="request-brief-web-btn"
                  >
                    Solicitar Brief Web
                  </button>
                  <a
                    href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20porque%20me%20gustar%C3%ADa%20cotizar%20un%20Dise%C3%B1o%20Web%20con%20Artiwebsite."
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 border border-[#0F3D3E]/35 hover:border-[#0F3D3E] hover:bg-[#0F3D3E]/8 text-[#0F3D3E] font-display font-bold text-sm rounded-full transition-colors duration-150"
                  >
                    Consulta WhatsApp
                  </a>
                </div>
              </article>
            </Reveal>

            {/* Automation */}
            <Reveal delay={2}>
              <article className="h-full bg-[#FAF6F0] border border-[#0F3D3E]/16 hover:border-[#2E6F73] rounded-[18px] p-7 sm:p-9 flex flex-col justify-between gap-7 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_20px_44px_rgba(15,61,62,0.10)]" id="service-card-auto">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="w-12 h-12 rounded-[14px] bg-[#A54B14] text-white flex items-center justify-center">
                      <Workflow size={22} />
                    </span>
                    <span className="font-mono text-xs font-semibold text-[#2E6F73]">02 / MAKE &amp; N8N</span>
                  </div>
                  <h3 className="font-display font-bold text-2xl text-[#0A0F14] tracking-tight mt-5 mb-2.5">
                    Automatización de Procesos
                  </h3>
                  <p className="text-[#32484A] text-[15px] leading-relaxed mb-5">
                    Eliminamos procesos manuales y repetitivos que le quitan tiempo a tu equipo. Integramos tus herramientas diarias (CRMs, sheets, chats) usando Make y n8n de manera eficiente.
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {['Make', 'n8n Integración', 'WhatsApp Automation', 'CRMs Sync', 'Notificaciones Slack'].map(tag => (
                      <span key={tag} className="font-mono text-xs px-3 py-1 rounded-full bg-[#EADCC8] text-[#0F3D3E] font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5 pt-5 border-t border-[#0F3D3E]/14">
                  <button
                    type="button"
                    onClick={() => onOpenBrief('auto')}
                    className="px-6 py-3 bg-[#A54B14] hover:bg-[#C6601F] text-white font-display font-bold text-sm rounded-full transition-all duration-150 active:scale-[0.97] cursor-pointer"
                    id="request-brief-auto-btn"
                  >
                    Solicitar Brief Automatización
                  </button>
                  <a
                    href="https://wa.me/584242508843?text=Hola%2C%20quisiera%20saber%20c%C3%B3mo%20automatizar%20un%20proceso%20operativo%20de%20mi%20negocio%20con%20n8n/Make."
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 border border-[#0F3D3E]/35 hover:border-[#0F3D3E] hover:bg-[#0F3D3E]/8 text-[#0F3D3E] font-display font-bold text-sm rounded-full transition-colors duration-150"
                  >
                    Cotizar por Chat
                  </a>
                </div>
              </article>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECCIÓN 2: SAAS + CELERYHOST (OSCURO) */}
      <section className="bg-[#0A0F14] text-[#F7F9FA] py-20 md:py-24 border-t border-[#7FB3B8]/18" id="saas">
        <div className="max-w-[1180px] mx-auto px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-7 mb-11">
            <h2 className="font-display font-bold text-3xl sm:text-[42px] leading-[1.08] tracking-[-0.025em] text-[#F7F9FA] max-w-[18ch]">
              SaaS que hemos construido para ti.
            </h2>
            <p className="text-[#A9C2C6] text-base leading-relaxed max-w-[44ch]">
              Software de alto rendimiento diseñado y operado directamente por Artiwebsite para optimizar áreas clave en empresas del continente.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {saasApps.map((app, i) => (
              <React.Fragment key={app.title}>
                <Reveal delay={(i + 1) as 1 | 2 | 3}>
                <article
                  className="h-full rounded-[18px] p-7 border border-[#7FB3B8]/18 hover:border-[#7FB3B8] flex flex-col justify-between gap-6 transition-all duration-200 hover:-translate-y-1"
                  style={{ background: 'linear-gradient(180deg, rgba(15, 61, 62, 0.45) 0%, rgba(10, 15, 20, 0.95) 100%)' }}
                >
                  <div>
                    <span
                      className={`inline-flex items-center font-mono text-[11px] font-semibold px-3 py-1 rounded-lg ${
                        app.warm
                          ? 'bg-[#C6601F]/22 text-[#F4A672]'
                          : 'bg-[#7FB3B8]/14 text-[#7FB3B8]'
                      }`}
                    >
                      {app.badge}
                    </span>
                    <h3 className="font-display font-bold text-[22px] text-[#F7F9FA] tracking-tight mt-4 mb-2.5">
                      {app.title}
                    </h3>
                    <p className="text-[15px] text-[#A9C2C6] leading-relaxed mb-5">
                      {app.desc}
                    </p>
                    <ul className="space-y-2">
                      {app.bullets.map(b => (
                        <li key={b} className="flex items-center gap-2.5 text-sm text-[#EADCC8]">
                          <Check size={15} className="text-[#7FB3B8] shrink-0" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <a
                    href={app.url}
                    target="_blank"
                    rel="noreferrer"
                    className="w-full py-3 bg-[#0F3D3E]/45 border border-[#7FB3B8]/30 hover:bg-[#2E6F73]/40 hover:border-[#7FB3B8] text-[#F7F9FA] font-display font-bold text-sm rounded-full inline-flex items-center justify-center gap-1.5 transition-colors duration-150"
                  >
                    Probar App <ArrowUpRight size={15} />
                  </a>
                </article>
              </Reveal>
              </React.Fragment>
            ))}
          </div>

          {/* ALIANZA CELERYHOST */}
          <Reveal>
            <div
              id="hosting"
              className="mt-20 rounded-[22px] p-6 sm:p-10 md:p-11 border border-[#7FB3B8]/25 grid grid-cols-1 lg:grid-cols-12 gap-9 items-center"
              style={{ background: 'linear-gradient(135deg, #092628 0%, #0D2D30 52%, #0A0F14 100%)' }}
            >
              <div className="lg:col-span-7">
                <h3 className="font-display font-bold text-2xl sm:text-[34px] leading-tight tracking-tight text-[#F7F9FA] mb-3.5">
                  Infraestructura robusta con CeleryHost
                </h3>
                <p className="text-[15px] text-[#EADCC8]/90 leading-relaxed max-w-[50ch] mb-6">
                  Gracias a nuestra alianza formal con <strong className="text-[#F7F9FA] font-semibold">CeleryHost</strong>, proveemos servidores VPS, hosting compartidos con cPanel y entornos optimizados para integraciones complejas en n8n con soporte técnico inmediato en español.
                </p>

                <div className="flex flex-wrap gap-x-6 gap-y-3 mb-7">
                  {['Uptime del 99.9%', 'Soporte en Español', 'WordPress & n8n'].map(perk => (
                    <span key={perk} className="inline-flex items-center gap-2 font-mono text-[13px] text-[#7FB3B8]">
                      <Check size={16} /> {perk}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap gap-2.5">
                  <a
                    href="https://celeryhost.com/"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-[#7FB3B8] hover:bg-[#96C5C9] text-[#0A0F14] font-display font-bold text-sm rounded-full inline-flex items-center gap-1.5 transition-all duration-150 active:scale-[0.97]"
                  >
                    Visitar Website <ArrowUpRight size={15} />
                  </a>
                  <a
                    href="https://celeryhost.com/n8n.html"
                    target="_blank"
                    rel="noreferrer"
                    className="px-6 py-3 bg-[#0F3D3E]/45 border border-[#7FB3B8]/30 hover:border-[#7FB3B8] text-[#F7F9FA] font-display font-bold text-sm rounded-full transition-colors duration-150"
                  >
                    Planes de n8n
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5 bg-[#0A0F14]/82 border border-[#7FB3B8]/20 rounded-2xl p-5 sm:p-6">
                <p className="font-mono text-xs uppercase tracking-[0.08em] text-[#7FB3B8] mb-3.5">
                  Planes de Hospedaje Populares
                </p>
                <div className="flex flex-col gap-2.5" role="radiogroup" aria-label="Planes de hospedaje CeleryHost">
                  {hostingPlans.map((plan, index) => {
                    const active = selectedHostingIndex === index;
                    return (
                      <div
                        key={plan.name}
                        role="radio"
                        aria-checked={active}
                        tabIndex={0}
                        onClick={() => setSelectedHostingIndex(index)}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            setSelectedHostingIndex(index);
                          }
                        }}
                        className={`p-3.5 rounded-xl border flex items-center justify-between gap-4 cursor-pointer transition-colors duration-150 ${
                          active
                            ? 'bg-[#2E6F73]/35 border-[#7FB3B8]'
                            : 'bg-[#0F3D3E]/25 border-[#7FB3B8]/16 hover:border-[#7FB3B8]/45'
                        }`}
                      >
                        <div>
                          <span className="block font-display text-[15px] font-bold text-[#F7F9FA] leading-tight">
                            {plan.name}
                          </span>
                          <span className="block text-xs text-[#A9C2C6] mt-0.5">{plan.specs}</span>
                        </div>
                        <div className="text-right shrink-0">
                          <span className="block font-mono text-[15px] font-bold text-[#7FB3B8] aw-tabular">
                            {plan.price}
                          </span>
                          <a
                            href={plan.url}
                            target="_blank"
                            rel="noreferrer"
                            onClick={(e) => e.stopPropagation()}
                            className="inline-block text-xs font-semibold text-[#EADCC8] underline underline-offset-3 mt-0.5 hover:text-white"
                          >
                            Contratar
                          </a>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
