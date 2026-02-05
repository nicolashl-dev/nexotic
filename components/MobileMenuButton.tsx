'use client';

import { useState, useCallback, memo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { COLORS, Z_INDEX } from '@/lib/constants';
import { MenuIcon, CloseIcon, HomeIcon, ChevronIcon } from '@/components/icons';

export default memo(function MobileMenuButton() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { t } = useLanguage();

  const toggleMenu = useCallback(() => {
    setIsMenuOpen(prev => !prev);
  }, []);

  return (
    <>
      {/* Mobile menu button */}
      <button 
        onClick={toggleMenu}
        className="relative flex items-center backdrop-blur-md pointer-events-auto transition-all duration-200"
        style={{ 
          backgroundColor: COLORS.background.navbar,
          color: COLORS.text.primary,
          borderRadius: '150px',
          padding: '12px 22px',
          gap: '6px',
          height: 'auto',
          minHeight: '48px',
          border: 'none',
          cursor: 'pointer'
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'scale(0.966)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'scale(1)';
        }}
        onMouseDown={(e) => {
          e.currentTarget.style.transform = 'scale(0.933)';
        }}
        onMouseUp={(e) => {
          e.currentTarget.style.transform = 'scale(0.966)';
        }}
      >
        <span className="font-inter font-medium text-sm tracking-tight-custom">{t('navMenu')}</span>
        <MenuIcon size={16} />
      </button>

      {/* Mobile fullscreen menu */}
      <div className={`fixed inset-0 bg-black transition-transform duration-500 ease-in-out ${isMenuOpen ? 'translate-y-0' : 'translate-y-full'}`} style={{ zIndex: Z_INDEX.modal }}>
        <div className="flex flex-col items-center justify-center min-h-screen p-8">
          {/* Close button */}
          <button 
            onClick={toggleMenu}
            className="absolute top-8 right-8 hover:opacity-70 transition-colors"
            style={{ color: COLORS.text.primary }}
          >
            <CloseIcon size={32} />
          </button>

          {/* Menu items */}
          <nav className="flex flex-col items-center space-y-8">
            <button 
              onClick={toggleMenu}
              className="flex items-center justify-center hover:opacity-70 transition-colors"
              style={{ color: COLORS.text.primary }}
            >
              <HomeIcon size={32} className="mr-4" />
              <span className="font-inter font-medium text-3xl tracking-tight-custom">{t('navHome')}</span>
            </button>

            <button 
              onClick={toggleMenu}
              className="flex items-center hover:opacity-70 transition-colors"
              style={{ color: COLORS.text.primary }}
            >
              <span className="font-inter font-medium text-3xl mr-2 tracking-tight-custom">{t('navServices')}</span>
              <ChevronIcon size={16} />
            </button>

            <button 
              onClick={toggleMenu}
              className="flex items-center hover:opacity-70 transition-colors"
              style={{ color: COLORS.text.primary }}
            >
              <span className="font-inter font-medium text-3xl mr-2 tracking-tight-custom">{t('navProjects')}</span>
              <ChevronIcon size={16} />
            </button>

            <button 
              onClick={toggleMenu}
              className="hover:opacity-70 transition-colors"
              style={{ color: COLORS.text.primary }}
            >
              <span className="font-inter font-medium text-3xl tracking-tight-custom">{t('navContact')}</span>
            </button>
          </nav>
        </div>
      </div>
    </>
  );
});