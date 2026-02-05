'use client';

import Image from 'next/image';
import LanguageSelector from './LanguageSelector';
import { useLanguage } from '@/contexts/LanguageContext';
import { Button } from '@/components/ui/Button';

export default function Hero() {
  const { t } = useLanguage();
  
  return (
    <section className="relative min-h-screen overflow-hidden bg-black">
      {/* Imagen de fondo */}
      <div
        className="absolute inset-0 bg-center bg-cover scale-105 blur-[2px] brightness-90"
        style={{ backgroundImage: "url('/bg.jpg')" }}
      />

      {/* Header con Logo y Selector de Idioma */}
      <div className="absolute top-15 left-4 sm:left-6 md:left-8 lg:left-15 right-4 sm:right-6 md:right-8 lg:right-15 z-30 flex justify-between items-center hero-header">
        {/* Logo */}
        <div>
          <Image 
            src="/logo.svg" 
            alt="Logo" 
            width={120}
            height={48}
            className="h-8 sm:h-10 md:h-12 w-auto hero-logo"
          />
        </div>

        {/* Language Selector */}
        <div className="hero-language-selector">
          <LanguageSelector />
        </div>
      </div>

      {/* Contenido principal */}
      <div className="relative z-20 flex flex-col justify-end min-h-screen w-full pl-4 sm:pl-6 md:pl-8 lg:pl-15 pr-8 sm:pr-12 md:pr-16 lg:pr-24 pb-50 sm:pb-50 md:pb-28 lg:pb-36 hero-content">
        <div className="flex flex-col lg:flex-row lg:justify-between lg:items-end gap-8 lg:gap-16">
          {/* Título principal */}
          <div className="flex-1">
            <h1 className="font-inter font-semibold text-white text-5xl sm:text-6xl md:text-7xl lg:text-[80px] xl:text-[100px] hero-title tracking-tight-custom">
              {t('heroTitle').split('\n').map((line, index) => (
                <span key={index}>
                  {line}
                  {index === 0 && <br />}
                </span>
              ))}
            </h1>
          </div>
          
          {/* Texto descriptivo y botón */}
          <div className="flex flex-col gap-6 lg:max-w-sm">
            <p className="font-inter font-semibold text-[19px] leading-[23.6px] sm:text-[20px] sm:leading-[24.9px] md:text-[21px] md:leading-[25.7px] lg:text-[22px] lg:leading-[26.6px] xl:text-[23px] xl:leading-[28.7px] hero-description tracking-tight-custom">
              <span style={{ color: '#91A0AE' }}>{t('heroDescription').split('\n')[0]}</span><br />
              <span className="text-white">{t('heroDescription').split('\n')[1]}</span>
            </p>
            <Button 
              variant="primary"
              size="md"
              className="self-start hero-button text-sm sm:text-sm md:text-sm lg:text-sm xl:text-sm"
              style={{
                width: '103px',
                height: '42px'
              }}
            >
              {t('heroButton')}
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}