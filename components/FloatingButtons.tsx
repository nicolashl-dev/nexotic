'use client';

import { memo } from 'react';
import SupportButton from './SupportButton';
import MobileMenuButton from './MobileMenuButton';

export default memo(function FloatingButtons() {
  return (
    <>
      {/* Botón de menú móvil - centrado en la parte inferior */}
      <div className="fixed bottom-4 sm:bottom-8 w-full flex justify-center pointer-events-none z-50 md:hidden">
        <div className="pointer-events-auto">
          <MobileMenuButton />
        </div>
      </div>
      
      {/* Botón de soporte - esquina inferior derecha */}
      <div className="fixed bottom-4 sm:bottom-8 right-4 sm:right-8 pointer-events-none z-50">
        <div className="pointer-events-auto">
          <SupportButton />
        </div>
      </div>
    </>
  );
});