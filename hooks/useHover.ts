import { useState, useCallback, useMemo } from 'react';
import { HoverState } from '@/types';
import { ANIMATION_CONFIG } from '@/lib/constants';

/**
 * Hook personalizado para manejar estados de hover con transiciones optimizado
 */
export function useHover() {
  const [hoverState, setHoverState] = useState<HoverState>({
    item: null,
    isTransitioning: false
  });

  // Memoizar la duración de transición para evitar accesos repetitivos
  const transitionDuration = useMemo(() => ANIMATION_CONFIG.transition.duration, []);

  const handleItemHover = useCallback((item: string) => {
    setHoverState(prevState => {
      if (prevState.item && prevState.item !== item) {
        // Si ya hay un item hovereado y es diferente, hacer transición
        setTimeout(() => {
          setHoverState({
            item,
            isTransitioning: false
          });
        }, transitionDuration);
        
        return { ...prevState, isTransitioning: true };
      } else {
        return {
          item,
          isTransitioning: false
        };
      }
    });
  }, [transitionDuration]);

  const handleItemLeave = useCallback(() => {
    setHoverState({
      item: null,
      isTransitioning: false
    });
  }, []);

  // Memoizar el objeto de retorno para evitar re-renders
  return useMemo(() => ({
    hoveredItem: hoverState.item,
    isTransitioning: hoverState.isTransitioning,
    handleItemHover,
    handleItemLeave
  }), [hoverState.item, hoverState.isTransitioning, handleItemHover, handleItemLeave]);
}