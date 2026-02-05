'use client';

import { useCallback, memo } from 'react';
import { useLanguage } from '@/contexts/LanguageContext';
import { SupportIcon } from '@/components/icons';
import styles from './SupportButton.module.css';

export default memo(function SupportButton() {
  const { t } = useLanguage();

  const handleSupportClick = useCallback(() => {
    // Aquí puedes integrar con tu sistema de soporte (Zendesk, Intercom, etc.)
    console.log('Abrir chat de soporte');
    // Ejemplo: window.open('https://tu-soporte.zendesk.com', '_blank');
    // O abrir un modal de chat interno
  }, []);

  return (
    <button
      onClick={handleSupportClick}
      className={styles.zendeskLauncher}
      aria-label={t('supportButton')}
    >
      <div className={styles.background}>
        <div className={styles.backgroundOverlay} />
      </div>
      
      <SupportIcon size={24} className={styles.supportIcon} />
      
      <span className={`${styles.body} font-inter font-medium text-sm tracking-tight-custom`}>
        {t('supportButton')}
      </span>
    </button>
  );
});