'use client';

import { useState, useCallback, useMemo, memo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { LanguageOption } from '@/types';
import { COLORS, ANIMATION_CONFIG } from '@/lib/constants';
import { GlobeIcon, ChevronIcon, CheckIcon } from '@/components/icons';

export default memo(function LanguageSelector() {
  const [isOpen, setIsOpen] = useState(false);
  const [isAnimating, setIsAnimating] = useState(false);
  const { language, setLanguage, t } = useLanguage();

  // Memoizar las opciones de idioma para evitar recrearlas
  const languages: LanguageOption[] = useMemo(() => [
    { code: 'ES', name: t('languageSpanish') },
    { code: 'EN', name: t('languageEnglish') }
  ], [t]);

  // Memoizar estilos para evitar recálculos
  const buttonStyle = useMemo(() => ({
    width: '117px',
    height: '48px',
    borderRadius: '16px'
  }), []);

  const dropdownStyle = useMemo(() => ({
    transitionDuration: `${ANIMATION_CONFIG.dropdown.duration}ms`,
    transitionTimingFunction: ANIMATION_CONFIG.dropdown.easing
  }), []);

  const toggleDropdown = useCallback(() => {
    if (!isOpen) {
      setIsOpen(true);
      setIsAnimating(true);
    } else {
      setIsAnimating(false);
      setTimeout(() => setIsOpen(false), ANIMATION_CONFIG.dropdown.duration);
    }
  }, [isOpen]);

  const selectLanguage = useCallback((langCode: 'ES' | 'EN') => {
    setLanguage(langCode);
    setIsAnimating(false);
    setTimeout(() => setIsOpen(false), ANIMATION_CONFIG.dropdown.duration);
  }, [setLanguage]);

  // Memoizar handlers de hover para evitar recrearlos
  const createHoverHandlers = useCallback((langCode: string) => ({
    onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
      if (language !== langCode) {
        e.currentTarget.style.backgroundColor = '#e9e9e9ff';
        e.currentTarget.style.color = '#1F2937';
      }
    },
    onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
      if (language !== langCode) {
        e.currentTarget.style.backgroundColor = '#FFFFFF';
        e.currentTarget.style.color = '#1F2937';
      }
    }
  }), [language]);

  return (
    <div className="relative">
      {/* Botón principal */}
      <button 
        onClick={toggleDropdown}
        className={`flex items-center justify-center bg-white/10 backdrop-blur-sm border transition-colors duration-200 ${
          isOpen 
            ? 'border-white hover:bg-white/20' 
            : 'border-white/20 hover:bg-white/20'
        }`}
        style={buttonStyle}
      >
        {/* Icono de globo */}
        <GlobeIcon size={24} color="white" className="mr-1" />
        
        {/* Texto del idioma actual */}
        <span className="font-inter font-medium text-white text-md tracking-tight-custom">
          {language}
        </span>
        
        {/* Flecha hacia abajo/arriba */}
        <ChevronIcon 
          size={24} 
          color="white" 
          className="ml-1"
          direction={isOpen ? 'up' : 'down'}
        />
      </button>

      {/* Dropdown menu */}
      {isOpen && (
        <div 
          className={`absolute top-full right-0 mt-2 bg-white backdrop-blur-md border border-gray-200 rounded-2xl shadow-xl overflow-hidden z-40 w-[160px] transition-all ${
            isAnimating 
              ? 'opacity-100 translate-y-0 scale-100' 
              : 'opacity-0 -translate-y-2 scale-95'
          }`}
          style={dropdownStyle}
        >
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => selectLanguage(lang.code)}
              className="w-full px-5 py-4 text-left transition-all duration-200 flex items-center justify-between group"
              style={{ 
                minHeight: '56px',
                backgroundColor: language === lang.code ? COLORS.primary : '#FFFFFF',
                color: language === lang.code ? '#FFFFFF' : '#1F2937',
                border: 'none'
              }}
              {...createHoverHandlers(lang.code)}
            >
              <span className="font-inter font-medium text-base whitespace-nowrap tracking-tight-custom">
                {lang.name}
              </span>
              {language === lang.code && (
                <CheckIcon size={16} color="#FFFFFF" className="ml-4 flex-shrink-0" />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
});