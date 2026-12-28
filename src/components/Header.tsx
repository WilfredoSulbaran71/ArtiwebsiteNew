import React, { useEffect, useState } from 'react';
import Logo from './Logo';
import { Menu, X, Database, MessageCircle } from 'lucide-react';
import { db } from '../lib/firebase';
import { collection, onSnapshot, query, where } from 'firebase/firestore';

interface HeaderProps {
  onOpenAdmin: () => void;
  onOpenBrief: (type: 'web' | 'auto') => void;
}

export default function Header({ onOpenAdmin }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [newLeadsCount, setNewLeadsCount] = useState(0);

  useEffect(() => {
    const q = query(collection(db, 'leads'), where('status', '==', 'Nuevo'));
    const unsubscribe = onSnapshot(
      q,
      (snapshot) => {
        setNewLeadsCount(snapshot.size);
      },
      () => {
        setNewLeadsCount(0);
      }
    );
    return () => unsubscribe();
  }, []);

  const navLinks = [
    { name: 'Servicios', href: '#servicios' },
    { name: 'SaaS', href: '#saas' },
    { name: 'Hosting', href: '#hosting' },
    { name: 'Nosotros', href: '#sobre' },
    { name: 'Preguntas', href: '#faq' },
  ];

  const badgeLabel = newLeadsCount > 9 ? '9+' : String(newLeadsCount);
  const adminTitle =
    newLeadsCount > 0
      ? `Panel de Leads — ${newLeadsCount} nuevo${newLeadsCount === 1 ? '' : 's'}`
      : 'Panel de Leads (Privado)';

  return (
    <nav className="sticky top-0 left-0 right-0 z-40 bg-[#0A0F14]/88 backdrop-blur-xl border-b border-[#7FB3B8]/18">
      <div className="max-w-[1180px] mx-auto px-6 h-[76px] flex items-center justify-between gap-5">
        <a href="#aw-top" className="flex items-center gap-3 group shrink-0">
          <Logo size={44} />
          <div className="flex flex-col">
            <span className="font-display text-[17px] font-bold text-[#F7F9FA] tracking-tight leading-tight">
              Artiwebsite
            </span>
            <span className="text-[11px] font-mono font-medium text-[#7FB3B8] tracking-[0.06em] uppercase">
              Wilfredo Sulbarán
            </span>
          </div>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {navLinks.map(link => (
            <li key={link.name}>
              <a
                href={link.href}
                className="text-[#A9C2C6] hover:text-[#F7F9FA] text-sm font-medium transition-colors duration-150"
              >
                {link.name}
              </a>
            </li>
          ))}
        </ul>

        <div className="hidden md:flex items-center gap-2.5">
          <button
            type="button"
            onClick={onOpenAdmin}
            className="relative p-2.5 text-[#A9C2C6] hover:text-[#F7F9FA] bg-[#0F3D3E]/45 hover:bg-[#0F3D3E]/80 border border-[#7FB3B8]/25 rounded-full transition-colors duration-150 cursor-pointer"
            title={adminTitle}
            aria-label={adminTitle}
            id="admin-dashboard-trigger"
          >
            <Database size={15} />
            {newLeadsCount > 0 && (
              <span className="absolute -top-1 -right-1 flex items-center justify-center min-w-[18px] h-[18px] px-1 rounded-full bg-[#C6601F] text-white font-mono text-[10px] font-bold leading-none ring-2 ring-[#0A0F14] aw-tabular">
                <span className="absolute inset-0 rounded-full bg-[#C6601F] opacity-60 animate-ping motion-reduce:hidden" aria-hidden="true" />
                <span className="relative">{badgeLabel}</span>
              </span>
            )}
          </button>

          <a
            href="#contacto"
            className="px-4 py-2 bg-[#0F3D3E]/45 border border-[#7FB3B8]/30 hover:border-[#7FB3B8] hover:bg-[#2E6F73]/40 text-[#F7F9FA] text-[13px] font-display font-bold rounded-full transition-colors duration-150"
          >
            Contacto
          </a>

          <a
            href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20desde%20Artiwebsite%20porque%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20soluciones%20digitales."
            target="_blank"
            rel="noreferrer"
            className="bg-[#7FB3B8] hover:bg-[#96C5C9] text-[#0A0F14] px-4 py-2 rounded-full text-[13px] font-display font-bold inline-flex items-center gap-1.5 transition-all duration-150 active:scale-[0.97]"
          >
            <MessageCircle size={15} />
            WhatsApp
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="relative md:hidden w-10 h-10 inline-flex items-center justify-center text-[#F7F9FA] rounded-xl bg-[#0F3D3E]/55 border border-[#7FB3B8]/25 cursor-pointer"
          aria-expanded={isMobileMenuOpen}
          aria-label="Abrir menú"
          id="mobile-menu-toggle"
        >
          {isMobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
          {!isMobileMenuOpen && newLeadsCount > 0 && (
            <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-[#C6601F] ring-2 ring-[#0A0F14]" aria-hidden="true" />
          )}
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0A0F14] border-t border-[#7FB3B8]/18 py-5 px-6 animate-fadeIn">
          <ul className="flex flex-col gap-3 mb-5">
            {navLinks.map(link => (
              <li key={link.name}>
                <a
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="block text-[#F7F9FA] text-base font-semibold py-1"
                >
                  {link.name}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                setIsMobileMenuOpen(false);
                onOpenAdmin();
              }}
              className="w-full py-2.5 bg-[#0F3D3E]/50 border border-[#7FB3B8]/25 text-[#7FB3B8] text-xs font-bold rounded-full flex items-center justify-center gap-2"
              id="mobile-admin-dashboard-btn"
            >
              <Database size={14} />
              <span>Panel de Leads (Privado)</span>
              {newLeadsCount > 0 && (
                <span className="inline-flex items-center justify-center min-w-[20px] h-[20px] px-1.5 rounded-full bg-[#C6601F] text-white font-mono text-[10px] font-bold leading-none aw-tabular">
                  {badgeLabel}
                </span>
              )}
            </button>
            <a
              href="#contacto"
              onClick={() => setIsMobileMenuOpen(false)}
              className="w-full py-2.5 bg-[#0F3D3E]/45 border border-[#7FB3B8]/30 text-center text-[#F7F9FA] text-xs font-display font-bold rounded-full"
            >
              Escribir Consulta
            </a>
            <a
              href="https://wa.me/584242508843?text=Hola%2C%20le%20escribo%20desde%20Artiwebsite%20porque%20me%20interesa%20conocer%20m%C3%A1s%20sobre%20sus%20soluciones%20digitales."
              target="_blank"
              rel="noreferrer"
              className="w-full py-2.5 bg-[#7FB3B8] text-[#0A0F14] text-center text-xs font-display font-bold rounded-full flex items-center justify-center gap-1.5"
            >
              <MessageCircle size={14} /> WhatsApp directo
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}
