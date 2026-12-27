import React from 'react';
import logoImg from '../assets/images/logo-artiwebsite.webp';

interface LogoProps {
  className?: string;
  size?: number;
}

export default function Logo({ className = '', size = 44 }: LogoProps) {
  return (
    <div
      className={`relative flex items-center justify-center select-none overflow-hidden rounded-full border border-[#7FB3B8]/45 bg-[#F5EFE6] shrink-0 transition-transform duration-200 ${className}`}
      style={{ width: size, height: size }}
    >
      <img
        src={logoImg}
        alt="Artiwebsite Logo"
        className="w-[94%] h-[94%] object-contain block transition-transform duration-200 group-hover:scale-105"
        referrerPolicy="no-referrer"
      />
    </div>
  );
}
