import React from 'react';

// Logo oficial (versão do Canva, dez/2026).
// variant "compact": sem o slogan, para o cabeçalho.
// variant "full": com "Experiência americana, qualidade brasileira".
export default function Logo({ size = 'medium', variant = 'compact', className = '' }) {
  const sizeClasses = {
    small: 'h-8 sm:h-9',
    medium: 'h-10 sm:h-12',
    large: 'h-16 sm:h-20',
  };

  const currentSize = sizeClasses[size] || sizeClasses.medium;
  const src = variant === 'full'
    ? '/images/logo-brothers-pool-brasil.png'
    : '/images/logo-brothers-pool-brasil-compacto.png';

  return (
    <div className={`inline-flex items-center bg-white px-3 py-1.5 rounded-2xl shadow-sm border border-slate-200/80 hover:scale-[1.03] hover:shadow-md transition-all duration-300 ${className}`}>
      <img
        src={src}
        alt="Brothers Pool Brasil - Experiência americana, qualidade brasileira"
        className={`${currentSize} w-auto object-contain`}
      />
    </div>
  );
}
