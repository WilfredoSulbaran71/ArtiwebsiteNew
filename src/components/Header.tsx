import React, { useState } from 'react';
import Logo from './Logo';
import { ArrowUpRight, Menu, MessageCircle, X } from 'lucide-react';

interface HeaderProps {
  onOpenAdmin: () => void;
  onOpenBrief: (type: 'web' | 'auto') => void;
}

const links = [
  { label: 'Soluciones', href: '#servicios' },
  { label: 'Productos', href: '#saas' },
  { label: 'Infraestructura', href: '#hosting' },
  { label: 'Estudio', href: '#sobre' },
  { label: 'Contacto', href: '#contacto' },
];

export default function Header({ onOpenAdmin }: HeaderProps) {
  const [open, setOpen] = useState(false);
  return (
    <header className="sticky top-0 z-50 border-b border-white/[.07] bg-[#080d12]/85 backdrop-blur-2xl">
      <nav className="aw-container flex h-[76px] items-center justify-between gap-6" aria-label="Navegación principal">
        <a href="#aw-top" className="flex shrink-0 items-center gap-3" aria-label="Artiwebsite, inicio">
          <Logo size={42} />
          <span className="flex flex-col">
            <span className="font-display text-[16px] font-extrabold tracking-[-.04em] text-white">artiwebsite<span className="text-[#66e0dc]">.</span></span>
            <span className="mt-0.5 font-mono text-[9px] uppercase tracking-[.2em] text-[#8fa6ad]">Estudio tecnológico</span>
          </span>
        </a>

        <div className="hidden items-center gap-8 lg:flex">
          {links.map(link => <a key={link.href} href={link.href} className="text-[12px] font-medium text-[#a9b9be] transition-colors hover:text-white">{link.label}</a>)}
        </div>

        <div className="hidden items-center gap-3 lg:flex">
          <button type="button" onClick={onOpenAdmin} className="rounded-full border border-white/10 px-4 py-2.5 text-[11px] font-semibold text-[#a9b9be] transition hover:border-[#66e0dc]/40 hover:text-white">Acceso privado</button>
          <a href="#contacto" className="inline-flex items-center gap-2 rounded-full bg-[#66e0dc] px-5 py-2.5 text-[12px] font-bold text-[#071114] transition hover:bg-[#8af0eb]">Hablemos <ArrowUpRight size={14}/></a>
        </div>

        <button type="button" className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-white lg:hidden" onClick={() => setOpen(v => !v)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}>
          {open ? <X size={19}/> : <Menu size={19}/>}
        </button>
      </nav>

      {open && <div className="border-t border-white/[.07] bg-[#0a1118] px-5 py-5 lg:hidden">
        <div className="mx-auto flex max-w-[1180px] flex-col gap-1">
          {links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="rounded-xl px-3 py-3 text-sm text-[#d6e2e4] hover:bg-white/[.05]">{link.label}</a>)}
          <a href="https://wa.me/584242508843" target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center justify-center gap-2 rounded-full bg-[#66e0dc] px-4 py-3 text-sm font-bold text-[#071114]"><MessageCircle size={16}/> WhatsApp</a>
          <button type="button" onClick={() => { setOpen(false); onOpenAdmin(); }} className="mt-2 rounded-full border border-white/10 px-4 py-3 text-sm text-white">Acceso privado</button>
        </div>
      </div>}
    </header>
  );
}
