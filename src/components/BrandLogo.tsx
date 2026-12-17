import React, { useState } from 'react';
import { LOGO_MGS_DATA_URI } from '../assets/logoMgs';

interface BrandLogoProps {
  className?: string;
}

/**
 * Logo oficial da MgS System Solar servida a partir do próprio bundle.
 * Se a imagem falhar por qualquer motivo, mostra a marca em texto
 * (nunca apenas o texto alternativo de uma imagem quebrada).
 */
export default function BrandLogo({ className = 'h-12' }: BrandLogoProps) {
  const [imageFailed, setImageFailed] = useState(false);

  if (imageFailed) {
    return (
      <span
        role="img"
        aria-label="MgS System Solar"
        className={`${className} inline-flex items-center gap-2 rounded-lg bg-white px-3 py-1 shadow-sm`}
      >
        <i className="fas fa-sun text-2xl text-[#FF6B00]" aria-hidden="true"></i>
        <span className="leading-none text-left">
          <span className="block text-xl font-black tracking-tight text-[#12355B]">MgS</span>
          <span className="block text-[10px] font-bold tracking-[0.18em] text-[#12355B]">
            SYSTEM SOLAR
          </span>
        </span>
      </span>
    );
  }

  return (
    <img
      src={LOGO_MGS_DATA_URI}
      alt="MgS System Solar"
      width={512}
      height={512}
      onError={() => setImageFailed(true)}
      className={`${className} aspect-square w-auto rounded-full bg-white object-cover shadow-sm`}
    />
  );
}
