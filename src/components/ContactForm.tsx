import React, { useState } from 'react';
import { db } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';
import { ArrowRight, CheckCircle2, Globe, Mail, MessageCircle } from 'lucide-react';
import Logo from './Logo';
import Reveal from './Reveal';

export default function ContactForm() {
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [email, setEmail] = useState('');
  const [telefono, setTelefono] = useState('');
  const [servicio, setServicio] = useState('');
  const [mensaje, setMensaje] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [feedbackMsg, setFeedbackMsg] = useState('');

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!nombre.trim() || !email.trim() || !servicio || !mensaje.trim()) {
      setFeedbackMsg('Completa los campos obligatorios (*) antes de continuar.');
      return;
    }

    setIsSubmitting(true);
    setFeedbackMsg('');

    try {
      await addDoc(collection(db, 'leads'), {
        nombre,
        apellido,
        email,
        telefono,
        servicio,
        mensaje,
        status: 'Nuevo',
        type: 'contacto',
        date: serverTimestamp()
      });

      setIsSuccess(true);
      setNombre('');
      setApellido('');
      setEmail('');
      setTelefono('');
      setServicio('');
      setMensaje('');
    } catch (err) {
      console.error('Error saving lead to Firestore:', err);
      setFeedbackMsg('No pudimos guardar la solicitud. Intenta escribirnos por WhatsApp.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="bg-[#0A0F14] text-[#F7F9FA] pt-20 md:pt-24 pb-12 border-t border-[#7FB3B8]/18" id="contacto">
      <div className="max-w-[1180px] mx-auto px-6">

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left info */}
          <Reveal className="lg:col-span-5 text-left">
            <h2 className="font-display font-bold text-3xl sm:text-[42px] leading-[1.08] tracking-[-0.025em] text-[#F7F9FA] mb-3.5">
              ¿Listo para dar el siguiente paso?
            </h2>
            <p className="text-[#A9C2C6] text-base leading-relaxed max-w-[44ch] mb-8">
              Cuéntanos qué requiere tu proyecto y responderemos con una propuesta técnica a medida en menos de 24 horas.
            </p>

            <div className="space-y-4 py-6 border-y border-[#7FB3B8]/18 mb-6" id="contact-channels-info">
              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#0F3D3E]/55 border border-[#7FB3B8]/20 text-[#7FB3B8] flex items-center justify-center shrink-0">
                  <MessageCircle size={18} />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#A9C2C6]">WhatsApp</span>
                  <a href="https://wa.me/584242508843" target="_blank" rel="noreferrer" className="block text-[15px] font-semibold text-[#F7F9FA] hover:underline">
                    +58 424 250 8843
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#0F3D3E]/55 border border-[#7FB3B8]/20 text-[#7FB3B8] flex items-center justify-center shrink-0">
                  <Mail size={18} />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#A9C2C6]">Email Directo</span>
                  <a href="mailto:wilartiwebsite@gmail.com" className="block text-[15px] font-semibold text-[#F7F9FA] hover:underline select-all">
                    wilartiwebsite@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-3.5">
                <span className="w-10 h-10 rounded-xl bg-[#0F3D3E]/55 border border-[#7FB3B8]/20 text-[#7FB3B8] flex items-center justify-center shrink-0">
                  <Globe size={18} />
                </span>
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-[#A9C2C6]">Cobertura Global</span>
                  <span className="block text-[15px] font-semibold text-[#EADCC8]">
                    Soporte Remoto • Latinoamérica
                  </span>
                </div>
              </div>
            </div>

            <a
              href="https://wa.me/584242508843?text=Hola%2C%20le%20contacto%20desde%20la%20p%C3%A1gina%20web%20para%20una%20reuni%C3%B3n."
              target="_blank"
              rel="noreferrer"
              className="px-6 py-3.5 bg-[#7FB3B8] hover:bg-[#96C5C9] text-[#0A0F14] font-display font-bold text-sm rounded-full inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.97]"
            >
              Chat de WhatsApp Directo
            </a>
          </Reveal>

          {/* Right Form */}
          <Reveal delay={1} className="lg:col-span-7">
            <div className="bg-[#0F3D3E]/30 border border-[#7FB3B8]/20 rounded-[20px] p-6 sm:p-8" id="contact-form-container">
              {isSuccess ? (
                <div className="text-center py-12 space-y-5" id="form-success-state">
                  <div className="w-14 h-14 bg-[#7FB3B8]/15 border border-[#7FB3B8]/35 text-[#7FB3B8] rounded-full flex items-center justify-center mx-auto">
                    <CheckCircle2 size={26} />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-xl text-[#F7F9FA]">¡Consulta Enviada Exitosamente!</h3>
                    <p className="text-[#A9C2C6] text-sm mt-2 max-w-sm mx-auto">
                      Los datos se guardaron de manera segura en nuestra base de datos. Te contactaremos en menos de 24 horas laborables.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsSuccess(false)}
                    className="px-5 py-2.5 bg-[#0A0F14] hover:bg-[#0F3D3E] text-sm font-display font-bold text-[#F7F9FA] border border-[#7FB3B8]/25 rounded-full transition-colors cursor-pointer"
                  >
                    Volver a consultar
                  </button>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} className="space-y-4" id="main-contact-form">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[11px] font-semibold text-[#EADCC8] tracking-wider uppercase">Nombre *</label>
                      <input
                        type="text"
                        value={nombre}
                        onChange={e => setNombre(e.target.value)}
                        placeholder="Tu nombre"
                        className="w-full bg-[#0A0F14]/85 border border-[#7FB3B8]/24 focus:border-[#7FB3B8] rounded-xl py-3 px-3.5 text-sm text-[#F7F9FA] outline-none transition-colors placeholder:text-[#A9C2C6]/55"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[11px] font-semibold text-[#EADCC8] tracking-wider uppercase">Apellido</label>
                      <input
                        type="text"
                        value={apellido}
                        onChange={e => setApellido(e.target.value)}
                        placeholder="Tu apellido"
                        className="w-full bg-[#0A0F14]/85 border border-[#7FB3B8]/24 focus:border-[#7FB3B8] rounded-xl py-3 px-3.5 text-sm text-[#F7F9FA] outline-none transition-colors placeholder:text-[#A9C2C6]/55"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[11px] font-semibold text-[#EADCC8] tracking-wider uppercase">Email Corporativo *</label>
                      <input
                        type="email"
                        value={email}
                        onChange={e => setEmail(e.target.value)}
                        placeholder="nombre@empresa.com"
                        className="w-full bg-[#0A0F14]/85 border border-[#7FB3B8]/24 focus:border-[#7FB3B8] rounded-xl py-3 px-3.5 text-sm text-[#F7F9FA] outline-none transition-colors placeholder:text-[#A9C2C6]/55"
                        required
                      />
                    </div>
                    <div className="flex flex-col gap-1.5">
                      <label className="font-mono text-[11px] font-semibold text-[#EADCC8] tracking-wider uppercase">WhatsApp</label>
                      <input
                        type="tel"
                        value={telefono}
                        onChange={e => setTelefono(e.target.value)}
                        placeholder="+58 424 000 0000"
                        className="w-full bg-[#0A0F14]/85 border border-[#7FB3B8]/24 focus:border-[#7FB3B8] rounded-xl py-3 px-3.5 text-sm text-[#F7F9FA] outline-none transition-colors placeholder:text-[#A9C2C6]/55"
                      />
                    </div>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] font-semibold text-[#EADCC8] tracking-wider uppercase">Servicio de interés *</label>
                    <select
                      value={servicio}
                      onChange={e => setServicio(e.target.value)}
                      className="w-full bg-[#0A0F14]/85 border border-[#7FB3B8]/24 focus:border-[#7FB3B8] rounded-xl py-3 px-3.5 text-sm text-[#F7F9FA] outline-none transition-colors cursor-pointer"
                      required
                    >
                      <option value="">Selecciona interés...</option>
                      <option value="Diseño y Desarrollo Web">Diseño y Desarrollo Web</option>
                      <option value="Automatización de Procesos">Automatización de Procesos</option>
                      <option value="Soluciones SaaS Propias">Soluciones SaaS Propias</option>
                      <option value="Hosting o Dominios CeleryHost">Hosting o Dominios CeleryHost</option>
                      <option value="Consulta Técnica General">Consulta Técnica General</option>
                    </select>
                  </div>

                  <div className="flex flex-col gap-1.5">
                    <label className="font-mono text-[11px] font-semibold text-[#EADCC8] tracking-wider uppercase">Mensaje o Requerimientos *</label>
                    <textarea
                      value={mensaje}
                      onChange={e => setMensaje(e.target.value)}
                      placeholder="Cuéntanos sobre tu necesidad de negocio..."
                      className="w-full bg-[#0A0F14]/85 border border-[#7FB3B8]/24 focus:border-[#7FB3B8] rounded-xl py-3 px-3.5 text-sm text-[#F7F9FA] outline-none transition-colors h-28 resize-y placeholder:text-[#A9C2C6]/55"
                      required
                    />
                  </div>

                  {feedbackMsg && (
                    <div className="text-sm text-[#EADCC8] bg-[#C6601F]/18 border border-[#C6601F]/45 py-2.5 px-3.5 rounded-xl">
                      {feedbackMsg}
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-3.5 bg-[#A54B14] hover:bg-[#C6601F] text-white font-display font-bold text-sm rounded-full inline-flex items-center justify-center gap-2 transition-all duration-150 active:scale-[0.98] cursor-pointer disabled:opacity-60"
                  >
                    {isSubmitting ? 'Enviando...' : 'Enviar Consulta'}
                    {!isSubmitting && <ArrowRight size={16} />}
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>

        {/* FOOTER */}
        <footer className="mt-20 pt-12 border-t border-[#7FB3B8]/18">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10">
            <div>
              <div className="flex items-center gap-2.5 mb-3.5">
                <Logo size={38} />
                <span className="font-display font-bold text-[#F7F9FA] text-base">Artiwebsite</span>
              </div>
              <p className="text-sm text-[#A9C2C6] leading-relaxed max-w-[30ch]">
                Sistemas, automatización inteligente, SaaS y hosting operados bajo un mismo estándar de calidad y confidencialidad.
              </p>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.08em] text-[#7FB3B8] mb-3.5">Servicios</h4>
              <ul className="space-y-2 text-sm text-[#A9C2C6]">
                <li><a href="#servicios" className="hover:text-[#F7F9FA] transition-colors">Diseño Web</a></li>
                <li><a href="#servicios" className="hover:text-[#F7F9FA] transition-colors">Automatización Make / n8n</a></li>
                <li><a href="#saas" className="hover:text-[#F7F9FA] transition-colors">Soluciones SaaS</a></li>
                <li><a href="#hosting" className="hover:text-[#F7F9FA] transition-colors">Planes de Hosting</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.08em] text-[#7FB3B8] mb-3.5">Lanzamientos</h4>
              <ul className="space-y-2 text-sm text-[#A9C2C6]">
                <li><a href="https://secret-keeper-336541522630.europe-west1.run.app/" target="_blank" rel="noreferrer" className="hover:text-[#F7F9FA] transition-colors">Secret Keeper</a></li>
                <li><a href="https://ais-pre-zwdthn4j4tyzwjiwpwu6cc-371536075499.europe-west3.run.app/#/profesionalink" target="_blank" rel="noreferrer" className="hover:text-[#F7F9FA] transition-colors">Profesionalink</a></li>
                <li><a href="https://control-y-reserva-de-spinning-118095867253.europe-west2.run.app/" target="_blank" rel="noreferrer" className="hover:text-[#F7F9FA] transition-colors">Velospin Central</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-mono text-xs uppercase tracking-[0.08em] text-[#7FB3B8] mb-3.5">Directorio Directo</h4>
              <div className="flex flex-wrap gap-2.5">
                <a
                  href="https://wa.me/584242508843"
                  target="_blank"
                  rel="noreferrer"
                  className="px-4 py-2 bg-[#0F3D3E]/45 border border-[#7FB3B8]/30 hover:border-[#7FB3B8] text-[#F7F9FA] rounded-full text-xs font-display font-bold transition-colors"
                >
                  WhatsApp
                </a>
                <a
                  href="mailto:wilartiwebsite@gmail.com"
                  className="px-4 py-2 bg-[#0F3D3E]/45 border border-[#7FB3B8]/30 hover:border-[#7FB3B8] text-[#F7F9FA] rounded-full text-xs font-display font-bold transition-colors"
                >
                  Correo
                </a>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 pt-6 border-t border-[#7FB3B8]/18 font-mono text-xs text-[#A9C2C6]">
            <span>© {new Date().getFullYear()} Artiwebsite • Ing. Wilfredo Sulbarán. Todos los derechos reservados.</span>
            <span>Desarrollado en Venezuela para Emprendedores Globales.</span>
          </div>
        </footer>

      </div>
    </section>
  );
}
