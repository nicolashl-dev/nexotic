'use client';

import { useCallback, memo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { useHover } from '@/hooks/useHover';
import { SERVICES_OPTIONS, PROJECTS_OPTIONS, COLORS, Z_INDEX } from '@/lib/constants';
import { ServiceOption, ProjectOption } from '@/types';
import { HomeIcon, ChevronIcon } from '@/components/icons';

export default memo(function FloatingNavbar() {
  const { hoveredItem, isTransitioning, handleItemHover, handleItemLeave } = useHover();
  const { t } = useLanguage();

  // Memoizar estilos para evitar recálculos
  const overlayStyle = useCallback(() => ({
    zIndex: Z_INDEX.overlay
  }), []);

  const navbarStyle = useCallback(() => ({
    zIndex: Z_INDEX.navbar
  }), []);

  const expandedSectionStyle = useCallback(() => ({
    width: '387px',
    backgroundColor: COLORS.background.dropdown
  }), []);

  const mainNavbarStyle = useCallback(() => ({
    width: '387px', 
    height: '48px',
    backgroundColor: COLORS.background.navbar
  }), []);

  // Memoizar handlers de hover para botones
  const createHoverHandlers = useCallback((color: string) => ({
    onMouseEnter: (e: React.MouseEvent<HTMLButtonElement>) => {
      e.currentTarget.style.backgroundColor = color;
    },
    onMouseLeave: (e: React.MouseEvent<HTMLButtonElement>) => {
      e.currentTarget.style.backgroundColor = 'transparent';
    }
  }), []);

  const serviceHoverHandlers = createHoverHandlers(COLORS.primary);
  const projectHoverHandlers = createHoverHandlers(COLORS.primary);

  return (
    <>
      {/* Overlay con opacidad cuando hay hover */}
      <div 
        className={`fixed inset-0 bg-black/20 backdrop-blur-sm pointer-events-none transition-all duration-300 ${
          hoveredItem ? 'opacity-100' : 'opacity-0'
        }`} 
        style={overlayStyle()}
      />

      <div className="fixed bottom-0 w-full flex justify-center pb-4 sm:pb-8 pointer-events-none" style={navbarStyle()}>
        {/* Desktop navbar expandible */}
        <div 
          className={`relative hidden md:flex flex-col items-center pointer-events-auto transition-all duration-300 ease-out ${
            hoveredItem ? 'transform -translate-y-2' : ''
          }`}
          onMouseLeave={handleItemLeave}
        >
          {/* Sección expandida - aparece arriba */}
          <div 
            className={`backdrop-blur-md rounded-2xl overflow-hidden mb-4 transition-all duration-300 ease-out ${
              hoveredItem && !isTransitioning
                ? 'opacity-100 translate-y-0 scale-100' 
                : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
            }`}
            style={expandedSectionStyle()}
          >
            {/* Contenido de Servicios */}
            <div className={`transition-all duration-300 ${hoveredItem === 'services' && !isTransitioning ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 absolute'}`}>
              {hoveredItem === 'services' && (
                <div className="p-4">
                  <h3 className="font-inter font-semibold text-sm mb-3 tracking-tight-custom" style={{ color: COLORS.text.primary }}>
                    {t('navServices')}
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {SERVICES_OPTIONS.map((service: ServiceOption, index: number) => (
                      <button
                        key={index}
                        className="text-left px-3 py-2 rounded-lg transition-colors duration-200"
                        style={{ color: COLORS.text.primary }}
                        {...serviceHoverHandlers}
                      >
                        <h4 className="font-inter font-medium text-sm tracking-tight-custom transition-colors duration-200">
                          {service.name}
                        </h4>
                        <p className="font-inter text-xs mt-1 tracking-tight-custom opacity-70 transition-colors duration-200" style={{ color: COLORS.text.secondary }}>
                          {service.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Contenido de Proyectos */}
            <div className={`transition-all duration-300 ${hoveredItem === 'projects' && !isTransitioning ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 absolute'}`}>
              {hoveredItem === 'projects' && (
                <div className="p-4">
                  <h3 className="font-inter font-semibold text-sm mb-3 tracking-tight-custom" style={{ color: COLORS.text.primary }}>
                    {t('navProjects')}
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {PROJECTS_OPTIONS.map((project: ProjectOption, index: number) => (
                      <button
                        key={index}
                        className="text-left px-3 py-2 rounded-lg transition-colors duration-200"
                        style={{ color: COLORS.text.primary }}
                        {...projectHoverHandlers}
                      >
                        <h4 className="font-inter font-medium text-sm tracking-tight-custom transition-colors duration-200">
                          {project.name}
                        </h4>
                        <p className="font-inter text-xs mt-1 tracking-tight-custom opacity-70 transition-colors duration-200" style={{ color: COLORS.text.secondary }}>
                          {project.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Navbar principal - siempre visible */}
          <div 
            className={`flex items-center backdrop-blur-md rounded-full px-2 gap-1 transition-all duration-300 ${
              hoveredItem ? 'shadow-lg shadow-black/20' : ''
            }`} 
            style={mainNavbarStyle()}
          >
            {/* Overlay hover effect */}
            <div className="absolute inset-0 bg-white/5 rounded-full opacity-0 hover:opacity-100 transition-opacity duration-[400ms]"></div>
            
            {/* Menu buttons */}
            <button className="relative flex items-center justify-center rounded-full h-11 px-4 hover:bg-white/10 transition-colors duration-200 group active" style={{ color: COLORS.text.primary }}>
              <div className="absolute inset-0 bg-white/10 rounded-full opacity-100 scale-100 transition-all duration-300"></div>
              <HomeIcon size={24} className="relative z-10" />
            </button>
            
            <button 
              className={`relative flex items-center rounded-full h-11 px-4 hover:bg-white/10 transition-all duration-200 group ${
                hoveredItem === 'services' ? 'bg-white/15' : ''
              }`}
              style={{ color: COLORS.text.primary }}
              onMouseEnter={() => handleItemHover('services')}
            >
              <span className="font-inter font-semibold text-sm relative z-10 mr-1 tracking-tight-custom">{t('navServices')}</span>
              <ChevronIcon 
                size={16} 
                className="relative z-10"
                direction={hoveredItem === 'services' ? 'up' : 'down'}
              />
            </button>
            
            <button 
              className={`relative flex items-center rounded-full h-11 px-4 hover:bg-white/10 transition-all duration-200 group ${
                hoveredItem === 'projects' ? 'bg-white/15' : ''
              }`}
              style={{ color: COLORS.text.primary }}
              onMouseEnter={() => handleItemHover('projects')}
            >
              <span className="font-inter font-medium text-sm relative z-10 mr-1 tracking-tight-custom">{t('navProjects')}</span>
              <ChevronIcon 
                size={16} 
                className="relative z-10"
                direction={hoveredItem === 'projects' ? 'up' : 'down'}
              />
            </button>
            
            <button className="relative flex items-center rounded-full h-11 px-5 hover:bg-white/10 transition-colors duration-200 group" style={{ color: COLORS.text.primary }}>
              <span className="font-inter font-medium text-sm relative z-10 mr-1 tracking-tight-custom">{t('navContact')}</span>
            </button>
          </div>
        </div>

      </div>
    </>
  );
});