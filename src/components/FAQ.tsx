import React, { useState } from 'react';
import Reveal from './Reveal';
import { ChevronDown } from 'lucide-react';

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      q: '¿Qué servicios ofrece Artiwebsite?',
      a: 'Artiwebsite ofrece cuatro áreas de servicio especializadas: diseño y desarrollo web totalmente responsivo, automatizaciones de procesos mediante Make y n8n, soluciones de software SaaS propias (Secret Keeper, Profesionalink y Velospin) y provisión de hosting administrado y registro de dominios en alianza formal con CeleryHost.'
    },
    {
      q: '¿Cuánto tiempo toma desarrollar un sitio web?',
      a: 'El cronograma de desarrollo se ajusta al alcance del proyecto. Un sitio web tipo OnePage o Landing Page toma típicamente entre 5 y 7 días hábiles. Sitios corporativos completos o portales de e-commerce pueden requerir de 2 a 4 semanas. Los plazos para automatizaciones operativas varían según la cantidad de herramientas a conectar.'
    },
    {
      q: '¿Cómo puedo solicitar un servicio?',
      a: 'Puedes completar los briefs interactivos que tenemos en cada área o rellenar el formulario de contacto directo en esta página. También puedes enviarnos un mensaje rápido por WhatsApp y te atenderemos en menos de 24 horas.'
    },
    {
      q: '¿Ofrecen soporte después de la entrega?',
      a: 'Sí. Cada sistema o sitio web entregado incluye 30 días de garantía técnica ante cualquier falla. Adicionalmente, ofrecemos planes de mantenimiento mensual opcionales con actualizaciones del servidor, copias de seguridad y soporte correctivo.'
    },
    {
      q: '¿Trabajan con clientes fuera de Venezuela?',
      a: 'Sí, prestamos consultoría y desarrollo 100% remoto para clientes de toda Latinoamérica (Colombia, Chile, Panamá, México, entre otros) y habla hispana. Aceptamos divisas, Binance Pay, transferencias directas y criptomonedas.'
    },
    {
      q: '¿Dónde puedo ver los precios del catálogo?',
      a: 'No cobramos tarifas fijas genéricas porque cada empresa tiene retos distintos de integración. Ajustamos la solución técnica a tu presupuesto inicial maximizando el retorno de inversión. Completa un brief o escríbenos para recibir un estimado exacto sin compromiso.'
    }
  ];

  const handleToggle = (index: number) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <section className="bg-[#0A0F14] text-[#F7F9FA] pb-20 md:pb-24" id="faq">
      <div className="max-w-[1180px] mx-auto px-6">
        <div className="pt-16 border-t border-[#7FB3B8]/18 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">

          <Reveal className="lg:col-span-5">
            <h2 className="font-display font-bold text-3xl sm:text-[38px] leading-[1.1] tracking-[-0.02em] text-[#F7F9FA] mb-3">
              Preguntas Frecuentes
            </h2>
            <p className="text-[#A9C2C6] text-[15px] leading-relaxed max-w-[38ch]">
              Respuestas directas a las dudas recurrentes sobre nuestra metodología, plazos, soporte y alcance.
            </p>
          </Reveal>

          <div className="lg:col-span-7 space-y-3" id="faq-accordion-list">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div
                  key={idx}
                  className={`rounded-[14px] border overflow-hidden transition-colors duration-150 ${
                    isOpen
                      ? 'bg-[#0F3D3E]/50 border-[#7FB3B8]'
                      : 'bg-[#0F3D3E]/30 border-[#7FB3B8]/18 hover:border-[#7FB3B8]/45'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => handleToggle(idx)}
                    aria-expanded={isOpen}
                    className="w-full text-left px-5 py-4.5 flex items-center justify-between gap-4 font-display font-semibold text-[15px] text-[#F7F9FA] cursor-pointer"
                    id={`faq-btn-${idx}`}
                  >
                    <span>{faq.q}</span>
                    <ChevronDown
                      size={18}
                      className={`text-[#7FB3B8] shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`}
                    />
                  </button>

                  <div
                    className="grid transition-[grid-template-rows] duration-250 ease-[cubic-bezier(0.23,1,0.32,1)]"
                    style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}
                  >
                    <div className="overflow-hidden">
                      <p className="px-5 pb-4.5 text-sm text-[#EADCC8]/90 leading-relaxed">
                        {faq.a}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </div>
    </section>
  );
}
