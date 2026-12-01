import { Component, Suspense, useEffect, useRef, useState } from 'react';
import { useSceneCapabilities } from '../utils/sceneCapabilities.js';

class WebGLErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

/**
 * Wraps lazy-loaded 3D canvases with:
 * - WebGL + prefers-reduced-motion checks
 * - Runtime ErrorBoundary fallback
 * - IntersectionObserver visibility tracking to pause off-screen rendering
 */
function Canvas3DWrapper({
  children,
  fallback = null,
  className = '',
  disableOnMobile = false,
}) {
  const containerRef = useRef(null);
  const [isInView, setIsInView] = useState(true);
  const { canRender3D, isMobile, isTabVisible } = useSceneCapabilities();

  useEffect(() => {
    const node = containerRef.current;
    if (!node || typeof IntersectionObserver === 'undefined') {
      return undefined;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { rootMargin: '140px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  const shouldRender = canRender3D && !(disableOnMobile && isMobile);
  const isActive = shouldRender && isInView && isTabVisible;

  return (
    <div ref={containerRef} className={className}>
      {shouldRender ? (
        <WebGLErrorBoundary fallback={fallback}>
          <Suspense fallback={fallback}>
            {typeof children === 'function'
              ? children({ isActive, isMobile })
              : children}
          </Suspense>
        </WebGLErrorBoundary>
      ) : (
        fallback
      )}
    </div>
  );
}

export default Canvas3DWrapper;
