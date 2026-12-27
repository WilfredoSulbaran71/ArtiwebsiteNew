import React from 'react';
import Logo from './Logo';
import Reveal from './Reveal';
import { Award, ShieldCheck, HeartHandshake, Star } from 'lucide-react';

export default function ProcessAndAbout() {
  const steps = [
    {
      num: '01',
      title: 'Descubrimiento',
      desc: 'Analizamos a fondo tu nicho de mercado, objetivos de negocio e interacciones de usuarios para diseñar un camino estratégico claro.',
    },
    {
      num: '02',
      title: 'Planificación',
      desc: 'Estructuramos prototipos, wireframes y flujos automatizados de datos para que valides el comportamiento antes del despliegue.',
    },
    {
      num: '03',
      title: 'Desarrollo & Lanzamiento',
      desc: 'Escribimos código limpio, robusto y escalable. Realizamos integraciones, pruebas en sandbox y entrega llave en mano.',
    }
  ];

  const values = [
    {
      title: 'Enfoque Humano',
      desc: 'Trato directo de ingeniero a empresario. No vendemos plantillas; entendemos tu meta corporativa antes de sugerir tecnología.',
      icon: <HeartHandshake className="text-[#A54B14]" size={18} />
    },
    {
      title: 'Soluciones a Medida',
      desc: 'Sistemas limpios y adaptados 100% que evitan cargos recurrentes de herramientas genéricas de suscripción.',
      icon: <Award className="text-[#A54B14]" size={18} />
    },
    {
      title: 'Transparencia',
      desc: 'Bases de datos seguras y administradas sin intermediarios. Tu infraestructura operativa te pertenece para siempre.',
      icon: <ShieldCheck className="text-[#A54B14]" size={18} />
    }
  ];

  const testimonials = [
    {
      text: '«Artiwebsite transformó por completo nuestra presencia. El portal corporativo no solo se ve de clase mundial, sino que gracias a la base de captación de leads ya recibimos llamadas directas de clientes.»',
      author: 'Carlos M.',
      role: 'Emprendedor • Venezuela',
      avatar: 'CM'
    },
    {
      text: '«La automatización de procesos mediante n8n que diseñó Wilfredo nos ahorra más de 12 horas operativas semanales de trabajo manual. Las alertas y el CRM sincronizado cambiaron nuestro flujo diario.»',
      author: 'Laura R.',
      role: 'Gerente • Pyme de Servicios',
      avatar: 'LR'
    },
    {
      text: '«Profesionalink simplificó mi prospección independiente. Un solo enlace elegante y veloz donde todos mis servicios se integran perfectamente. Mi tasa de conversión de leads subió notablemente.»',
      author: 'Andrea P.',
      role: 'Consultora de Negocios',
      avatar: 'AP'
    }
  ];

  return (
    <>
      {/* SOBRE NOSOTROS & PROCESO (ARENA CÁLIDA) */}
      <section className="bg-[#F5EFE6] text-[#0A0F14] py-20 md:py-24" id="sobre">
        <div className="max-w-[1180px] mx-auto px-6">

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center pb-16 border-b border-[#0F3D3E]/16">
            <Reveal className="lg:col-span-4">
              <div className="bg-[#0F3D3E] text-[#F7F9FA] rounded-[20px] p-9 flex flex-col items-center text-center gap-3.5 shadow-[0_22px_44px_rgba(10,15,20,0.14)]">
                <Logo size={116} className="border-2 border-[#0F3D3E]/25" />
                <span className="font-display text-lg font-bold text-[#EADCC8]">Artiwebsite</span>
                <span className="font-mono text-xs text-[#7FB3B8]">Software, IA &amp; Automatización</span>
              </div>
            </Reveal>

            <Reveal delay={1} className="lg:col-span-8">
              <h2 className="font-display font-bold text-3xl sm:text-[40px] leading-[1.1] tracking-[-0.025em] text-[#0F3D3E] mb-4">
                Un emprendimiento que nace de la pasión por la tecnología útil.
              </h2>
              <p className="text-[#32484A] text-base leading-relaxed max-w-[62ch] mb-7">
                Artiwebsite es un estudio de desarrollo de software libre liderado por el <strong className="text-[#0A0F14] font-semibold">Ing. Wilfredo Sulbarán</strong>. Con más de una década de experiencia analizando la arquitectura de TI en empresas de Venezuela y Latinoamérica, creemos en crear código que libere tiempo y maximice ingresos.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {values.map(val => (
                  <div key={val.title} className="bg-[#FAF6F0] border border-[#0F3D3E]/16 rounded-[14px] p-4.5">
                    <div className="flex items-center gap-2.5 mb-2">
                      {val.icon}
                      <h3 className="font-display font-bold text-[15px] text-[#0A0F14]">{val.title}</h3>
                    </div>
                    <p className="text-[13px] text-[#32484A] leading-relaxed">{val.desc}</p>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* PROCESO METODOLÓGICO */}
          <div className="pt-16">
            <Reveal className="flex flex-wrap items-end justify-between gap-7 mb-11">
              <h2 className="font-display font-bold text-3xl sm:text-[40px] leading-[1.08] tracking-[-0.025em] text-[#0F3D3E] max-w-[18ch]">
                Un proceso claro, de inicio a fin.
              </h2>
              <p className="text-[#32484A] text-base leading-relaxed max-w-[44ch]">
                Seguimos un marco de trabajo paso a paso para asegurarnos de que tu inversión en software responda exactamente a tus métricas.
              </p>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {steps.map((step, idx) => (
                <React.Fragment key={step.num}>
                <Reveal delay={(idx + 1) as 1 | 2 | 3}>
                  <article className="h-full bg-[#FAF6F0] border border-[#0F3D3E]/16 rounded-2xl p-7">
                    <span className="inline-block font-mono text-xl font-bold text-[#A54B14] pb-2 border-b-2 border-[#A54B14] mb-4 aw-tabular">
                      {step.num}
                    </span>
                    <h3 className="font-display font-bold text-xl text-[#0F3D3E] mb-2.5">{step.title}</h3>
                    <p className="text-[15px] text-[#32484A] leading-relaxed">{step.desc}</p>
                  </article>
                </Reveal>
                </React.Fragment>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* TESTIMONIOS (PETROL OSCURO) */}
      <section
        className="text-[#F7F9FA] pt-20 md:pt-24 pb-16"
        style={{ background: 'linear-gradient(180deg, #092628 0%, #0A0F14 100%)' }}
      >
        <div className="max-w-[1180px] mx-auto px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-7 mb-11">
            <h2 className="font-display font-bold text-3xl sm:text-[40px] leading-[1.08] tracking-[-0.025em] text-[#F7F9FA] max-w-[20ch]">
              Lo que dicen nuestros clientes de Latinoamérica
            </h2>
            <p className="text-[#A9C2C6] text-base leading-relaxed max-w-[44ch]">
              Casos reales de fundadores y gerentes que mejoraron su tracción comercial y flujos operativos junto a Artiwebsite.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {testimonials.map((t, idx) => (
              <React.Fragment key={t.author}>
              <Reveal delay={(idx + 1) as 1 | 2 | 3}>
                <figure className="h-full bg-[#0A0F14]/72 border border-[#7FB3B8]/18 rounded-[18px] p-7 flex flex-col justify-between gap-6">
                  <div>
                    <div className="flex gap-1 text-[#F4A672] mb-3.5" aria-label="5 de 5 estrellas">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={15} className="fill-current" />
                      ))}
                    </div>
                    <blockquote className="text-[15px] text-[#EADCC8] leading-relaxed">
                      {t.text}
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-3 pt-4 border-t border-[#7FB3B8]/14">
                    <span className="w-10 h-10 rounded-full bg-[#0F3D3E] border border-[#7FB3B8]/35 text-[#7FB3B8] font-display font-bold text-xs flex items-center justify-center shrink-0">
                      {t.avatar}
                    </span>
                    <div>
                      <strong className="block text-sm text-[#F7F9FA] leading-tight">{t.author}</strong>
                      <span className="block text-xs text-[#A9C2C6] mt-0.5">{t.role}</span>
                    </div>
                  </figcaption>
                </figure>
              </Reveal>
              </React.Fragment>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
