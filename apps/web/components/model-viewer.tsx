'use client';

import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import {
  type CSSProperties,
  type DetailedHTMLProps,
  type HTMLAttributes,
  useEffect,
  useRef,
  useState,
} from 'react';
import { isArButtonClick } from '@/lib/ar-device';
import { cn } from '@/lib/utils';
import { hasWebGL } from '@/lib/webgl';

declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        alt?: string;
        poster?: string;
        loading?: 'auto' | 'lazy' | 'eager';
        reveal?: 'auto' | 'manual';
        ar?: boolean;
        'ar-modes'?: string;
        'camera-controls'?: boolean;
        'disable-zoom'?: boolean;
        'auto-rotate'?: boolean;
        'auto-rotate-delay'?: string;
        'rotation-per-second'?: string;
        'interaction-prompt'?: string;
        'camera-orbit'?: string;
        'shadow-intensity'?: string;
        'shadow-softness'?: string;
        'environment-image'?: string;
        'touch-action'?: string;
        exposure?: string;
      };
    }
  }
}

let loader: Promise<unknown> | null = null;
const loadModelViewer = () => {
  loader ??= import('@google/model-viewer');
  return loader;
};

type Props = {
  src: string;
  alt: string;
  className?: string;
  style?: CSSProperties;
  interactive?: boolean;
  zoom?: boolean;
  ar?: boolean;
  lazy?: boolean;
  rotationSpeed?: string;
  /** Starting camera, in model-viewer's `camera-orbit` syntax. */
  cameraOrbit?: string;
  autoRotate?: boolean;
  /** Called once the model has loaded and is drawn, with the <model-viewer> element. */
  onLoad?: (element: HTMLElement) => void;
  /** Called when the viewer's own AR button is pressed, which opens the phone's AR. */
  onArOpen?: () => void;
};

// Google's <model-viewer>, loaded on the client only, and only once its box comes near the
// viewport: the library bundles its own three.js (~370 KB), so a viewer far down a page must not
// download it during the first paint. The box keeps its size while empty, so nothing shifts.
export function ModelViewer(props: Props) {
  // A new URL is a new load, even when React reuses the surrounding render page.
  return <ModelViewerInstance key={props.src} {...props} />;
}

function ModelViewerInstance({
  src,
  alt,
  className,
  style,
  interactive = false,
  zoom = true,
  ar = false,
  lazy = true,
  rotationSpeed = '24deg',
  cameraOrbit,
  autoRotate = true,
  onLoad,
  onArOpen,
}: Props) {
  const t = useTranslations('Render');
  const [status, setStatus] = useState<'loading' | 'loaded' | 'error'>('loading');
  const box = useRef<HTMLDivElement>(null);
  const viewer = useRef<HTMLElement>(null);
  const [ready, setReady] = useState(false);
  // Read through a ref so a new callback on every render does not re-attach the listener.
  const onLoadRef = useRef(onLoad);
  onLoadRef.current = onLoad;
  const onArOpenRef = useRef(onArOpen);
  onArOpenRef.current = onArOpen;
  // use-effect-audit: ignore loads the model-viewer web component when the box nears the viewport (IntersectionObserver)
  useEffect(() => {
    const element = box.current;
    if (!element) return;
    const controller = new AbortController();
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        observer.disconnect();
        loadModelViewer()
          .then(() => {
            if (!controller.signal.aborted) setReady(true);
          })
          .catch(() => {
            if (!controller.signal.aborted) setStatus('error');
          });
      },
      { rootMargin: '300px 0px' },
    );
    observer.observe(element);
    return () => {
      controller.abort();
      observer.disconnect();
    };
  }, []);
  // use-effect-audit: ignore listens to events on the model-viewer element, a widget outside React
  useEffect(() => {
    const element = viewer.current;
    const container = box.current;
    if (!ready || !element || !container) return;
    // The wheel zooms the model only with ctrl or cmd held (which is also how a trackpad pinch
    // arrives) or once the viewer has been clicked, until the pointer leaves it. Otherwise the
    // event never reaches <model-viewer>, so the page scrolls as it would anywhere else. Touch is
    // untouched: pan-y lets a vertical swipe scroll the page and a pinch still zooms.
    let isZoomArmed = false;
    const arm = () => {
      isZoomArmed = true;
    };
    const disarm = () => {
      isZoomArmed = false;
    };
    const handleWheel = (event: WheelEvent) => {
      if (!isZoomArmed && !event.ctrlKey && !event.metaKey) event.stopPropagation();
    };
    element.addEventListener('pointerdown', arm);
    container.addEventListener('pointerleave', disarm);
    container.addEventListener('wheel', handleWheel, { capture: true, passive: true });
    const handleLoad = () => {
      setStatus('loaded');
      onLoadRef.current?.(element);
    };
    const handleError = () => setStatus('error');
    // The AR button lives in the element's shadow root; its click reaches the host composed.
    const handleClick = (event: Event) => {
      if (isArButtonClick(event.composedPath())) onArOpenRef.current?.();
    };
    element.addEventListener('load', handleLoad);
    element.addEventListener('error', handleError);
    element.addEventListener('click', handleClick);
    // Cached models can finish before the effect attaches its listeners.
    if ('loaded' in element && element.loaded === true) handleLoad();
    return () => {
      element.removeEventListener('pointerdown', arm);
      container.removeEventListener('pointerleave', disarm);
      container.removeEventListener('wheel', handleWheel, { capture: true });
      element.removeEventListener('load', handleLoad);
      element.removeEventListener('error', handleError);
      element.removeEventListener('click', handleClick);
    };
  }, [ready]);

  // Without WebGL <model-viewer> has no AR renderer and its AR mode selection throws.
  const canAr = ar && ready && hasWebGL();

  return (
    <div
      ref={box}
      className={cn('relative size-full', className)}
      style={style}
      aria-busy={status === 'loading'}
    >
      {status !== 'loaded' && (
        <div
          role={status === 'error' ? 'alert' : 'status'}
          className="pointer-events-none absolute inset-0 z-10 flex flex-col items-center justify-center gap-3 p-4 text-center text-sm text-muted-foreground"
        >
          {status === 'loading' && (
            <Loader2 className="size-6 animate-spin motion-reduce:animate-none" aria-hidden />
          )}
          <span>{t(status === 'error' ? 'modelLoadError' : 'modelLoading')}</span>
        </div>
      )}
      {ready && (
        <model-viewer
          ref={viewer}
          src={src}
          alt={alt}
          loading={lazy ? 'lazy' : 'eager'}
          auto-rotate={autoRotate || undefined}
          auto-rotate-delay="0"
          camera-orbit={cameraOrbit}
          rotation-per-second={rotationSpeed}
          interaction-prompt="none"
          camera-controls={interactive || undefined}
          disable-zoom={!interactive || !zoom || undefined}
          touch-action={interactive ? 'pan-y' : undefined}
          ar={canAr || undefined}
          ar-modes={canAr ? 'webxr scene-viewer quick-look' : undefined}
          shadow-intensity="1"
          shadow-softness="1"
          exposure="1"
          style={{
            width: '100%',
            height: '100%',
            background: 'transparent',
            pointerEvents: interactive ? 'auto' : 'none',
            cursor: interactive ? 'grab' : undefined,
          }}
        />
      )}
    </div>
  );
}
