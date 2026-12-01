import { useEffect, useState } from 'react';
import { useReducedMotion } from 'framer-motion';

/**
 * Safely checks whether WebGL is supported in the current browser.
 * Returns false on SSR or environments without WebGL context support.
 */
export function isWebGLAvailable() {
  if (typeof window === 'undefined' || typeof document === 'undefined') {
    return false;
  }
  try {
    const canvas = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (canvas.getContext('webgl2') || canvas.getContext('webgl'))
    );
  } catch {
    return false;
  }
}

/**
 * Provides runtime scene capabilities for adaptive 3D rendering:
 * - Disables 3D when WebGL is unavailable or user prefers reduced motion
 * - Tracks mobile viewport width for lighter particle/geometry budgets
 * - Tracks tab visibility to pause continuous rendering in background tabs
 */
export function useSceneCapabilities() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [webglSupported, setWebglSupported] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [isTabVisible, setIsTabVisible] = useState(true);

  useEffect(() => {
    setWebglSupported(isWebGLAvailable());
    setIsMobile(window.innerWidth < 768);
    setIsTabVisible(document.visibilityState !== 'hidden');

    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };

    const handleVisibility = () => {
      setIsTabVisible(document.visibilityState !== 'hidden');
    };

    window.addEventListener('resize', handleResize, { passive: true });
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      window.removeEventListener('resize', handleResize);
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, []);

  return {
    canRender3D: webglSupported && !prefersReducedMotion,
    prefersReducedMotion,
    isMobile,
    isTabVisible,
  };
}
