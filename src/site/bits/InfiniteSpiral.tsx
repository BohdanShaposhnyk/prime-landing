import { useLayoutEffect, useMemo, useRef, type CSSProperties, type PointerEvent as ReactPointerEvent, type RefObject } from 'react';
import { t } from '@/site/copy/translate';
import { intersectsSnapPort, observeSnapPort, snapScrollRoot } from '@/site/hooks/snap-in-view';
import { clamp } from '@/site/lib/math';
import { prefersReducedMotion } from '@/site/lib/motion';

export interface InfiniteSpiralItem {
  id?: string | number;
  src: string;
  alt?: string;
  href?: string;
  target?: '_blank' | '_self' | '_parent' | '_top';
  label?: string;
}

export interface InfiniteSpiralProps {
  items?: Array<string | InfiniteSpiralItem>;
  speed?: number;
  direction?: 'up' | 'down';
  animationMode?: 'auto' | 'drag' | 'scroll' | 'all';
  radius?: number;
  cardWidth?: number;
  cardHeight?: number;
  verticalSpacing?: number;
  perspective?: number;
  cardsPerTurn?: number;
  rotation?: number;
  cardTilt?: number;
  cardRadius?: number;
  centerScale?: number;
  /** Card steps for focus to fall from 1 to 0. Defaults to 65% of one turn. */
  focusReach?: number;
  edgeFade?: number;
  edgeBlur?: number;
  pauseOnHover?: boolean;
  imageFit?: CSSProperties['objectFit'];
  /** Grayscale once focus hits 0. The front card stays in color. */
  grayscale?: number;
  /** Brightness once focus hits 0. The front card stays at full light. */
  brightness?: number;
  className?: string;
  /** When set, the helix follows this value (card index) instead of auto / window-scroll. */
  drivenProgressRef?: RefObject<number>;
  /** Keep the first card at the top and the last at the bottom. No wrap past either end. */
  finite?: boolean;
}

type NormalizedItem = InfiniteSpiralItem & { alt: string };

const modulo = (value: number, divisor: number) => ((value % divisor) + divisor) % divisor;
const smoothstep = (min: number, max: number, value: number) => {
  const x = clamp((value - min) / (max - min || 1), 0, 1);
  return x * x * (3 - 2 * x);
};

/** One filter pass. Identity stays `none` so the front card is not a filtered layer. */
function cardFilter(level: number, gray: number, blur: number) {
  let filter = '';
  if (level < 0.999) filter += `brightness(${level.toFixed(3)})`;
  if (gray > 0.001) filter += `${filter ? ' ' : ''}grayscale(${gray.toFixed(3)})`;
  if (blur > 0.01) filter += `${filter ? ' ' : ''}blur(${blur.toFixed(2)}px)`;
  return filter || 'none';
}

/** Perspective scale clamp. The front card is the larger of these. */
const DEPTH_MIN = 0.72;
const DEPTH_MAX = 1.45;
const CARD_BORDER_ALPHA = 0.25;
const CARD_SHADOW_ALPHA = 0.2;

const InfiniteSpiral = ({
  items = [],
  speed = 0.55,
  direction = 'up',
  animationMode = 'auto',
  radius = 170,
  cardWidth = 100,
  cardHeight = 100,
  verticalSpacing = 60,
  perspective = 1000,
  cardsPerTurn = 7,
  rotation = 0,
  cardTilt = 0,
  cardRadius = 10,
  centerScale = 1.2,
  focusReach,
  edgeFade = 0.3,
  edgeBlur = 6,
  pauseOnHover = true,
  imageFit = 'cover',
  grayscale = 0,
  brightness = 1,
  className = '',
  drivenProgressRef,
  finite = false
}: InfiniteSpiralProps) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const cardRefs = useRef<Array<HTMLAnchorElement | HTMLDivElement | null>>([]);
  const grayRefs = useRef<Array<HTMLImageElement | null>>([]);
  const dimRefs = useRef<Array<HTMLDivElement | null>>([]);
  const progressRef = useRef(0);
  const targetProgressRef = useRef(0);
  const autoSpeedRef = useRef(0);
  const hoveredRef = useRef(false);
  const visibleRef = useRef(false);
  const draggingRef = useRef(false);
  const lastPointerYRef = useRef(0);
  const dragMovedRef = useRef(false);

  const normalizedItems = useMemo<NormalizedItem[]>(
    () =>
      items.map((item, index) =>
        typeof item === 'string'
          ? { src: item, alt: `Spiral image ${index + 1}` }
          : { alt: `Spiral image ${index + 1}`, ...item }
      ),
    [items]
  );

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root || normalizedItems.length === 0) return;

    let frameId = 0;
    let previousTime = performance.now();
    let paintedProgress = Number.NaN;
    let paintedRaster = 0;
    let paintedOrder = '';
    let bounds = root.getBoundingClientRect();
    const driven = Boolean(drivenProgressRef);
    const scrollEnabled = !driven && (animationMode === 'scroll' || animationMode === 'all');
    const scrollSpeedMultiplier = Math.max(speed, 0) / 0.55;
    if (driven && drivenProgressRef) {
      const start = drivenProgressRef.current;
      progressRef.current = start;
      targetProgressRef.current = start;
    }
    let lastScrollY = window.scrollY;
    const resizeObserver = new ResizeObserver(() => {
      bounds = root.getBoundingClientRect();
      kick();
    });
    let tabVisible = document.visibilityState !== 'hidden';
    visibleRef.current = intersectsSnapPort(root);
    const pointerOn = normalizedItems.map(() => false);
    const shadowLevel = normalizedItems.map(() => Number.NaN);

    const render = (time: number, force = false) => {
      if (!force && (!visibleRef.current || !tabVisible)) {
        frameId = 0;
        return;
      }
      const delta = Math.min((time - previousTime) / 1000, 0.05);
      previousTime = time;
      if (driven && drivenProgressRef) {
        targetProgressRef.current = drivenProgressRef.current;
      } else {
        const autoEnabled = animationMode === 'auto' || animationMode === 'all';
        const motionPaused = draggingRef.current || (pauseOnHover && hoveredRef.current);
        const directionMultiplier = direction === 'down' ? -1 : 1;
        const desiredAutoSpeed =
          autoEnabled && visibleRef.current && !prefersReducedMotion() && !motionPaused
            ? speed * directionMultiplier
            : 0;
        const speedBlend = 1 - Math.exp(-delta * 7);
        autoSpeedRef.current += (desiredAutoSpeed - autoSpeedRef.current) * speedBlend;
        targetProgressRef.current += autoSpeedRef.current * delta;
      }

      const followK = driven ? 18 : draggingRef.current ? 22 : 11;
      const followBlend = 1 - Math.exp(-delta * followK);
      progressRef.current += (targetProgressRef.current - progressRef.current) * followBlend;

      const gap = Math.abs(targetProgressRef.current - progressRef.current);
      const autoMoving = Math.abs(autoSpeedRef.current) > 0.0001;
      const moving = gap > 0.001 || autoMoving || draggingRef.current;
      const width = Math.max(bounds.width, 1);
      const height = Math.max(bounds.height, 1);
      const fit = Math.min(1, width / (cardWidth * 2.8), height / (cardHeight * 2.35));
      // Layout box is the largest size a card reaches. Transform scale stays ≤ 1,
      // so the browser never stretches a small texture up to the front card.
      const rasterScale = fit * Math.max(1, centerScale) * DEPTH_MAX;
      const rasterChanged = Math.abs(rasterScale - paintedRaster) > 0.001;
      if (!moving && !rasterChanged && Math.abs(progressRef.current - paintedProgress) < 0.0005) {
        frameId = 0;
        return;
      }
      paintedProgress = progressRef.current;

      const count = normalizedItems.length;
      const half = count / 2;
      const responsiveRadius = Math.min(radius, Math.max(72, width * 0.36)) * fit;
      const fadeStart = clamp(1 - edgeFade, 0, 0.98);
      const turnSize = Math.max(cardsPerTurn, 1);
      const reach = Math.max(focusReach ?? turnSize * 0.65, 0.01);
      const grayAmount = clamp(grayscale, 0, 1);
      const dim = 1 - clamp(brightness, 0, 1);
      if (rasterChanged) {
        paintedRaster = rasterScale;
        root.style.setProperty('--spiral-width', `${cardWidth * rasterScale}px`);
        root.style.setProperty('--spiral-height', `${cardHeight * rasterScale}px`);
        root.style.setProperty('--spiral-radius', `${cardRadius * rasterScale}px`);
      }

      const depths = new Array<number>(count);
      cardRefs.current.forEach((card, index) => {
        if (!card) return;
        const wrapped = modulo(index - progressRef.current + half, count) - half;
        const offset = finite ? index - progressRef.current : wrapped;
        const offStack = finite && Math.abs(offset) >= Math.max(half, 1);
        const edge = Math.min(Math.abs(offset) / Math.max(half, 1), 1);
        const opacity = offStack ? 0 : 1 - smoothstep(fadeStart, 1, edge);
        const focus = 1 - Math.min(Math.abs(offset) / reach, 1);
        const scale = (1 + (centerScale - 1) * focus) * fit;
        const angle = offset * (360 / turnSize) + rotation;
        const angleRadians = (angle * Math.PI) / 180;
        const x = Math.sin(angleRadians) * responsiveRadius;
        const z = Math.cos(angleRadians) * responsiveRadius;
        const depthScale = clamp(perspective / Math.max(perspective - z, 1), DEPTH_MIN, DEPTH_MAX);
        const visualScale = scale * depthScale;
        const depth = (z / Math.max(responsiveRadius, 1) + 1) / 2;
        const recede = 1 - focus;
        const blur = edgeBlur * smoothstep(0.35, 1, edge);
        const level = 1 - dim * recede;
        const gray = grayAmount * recede;
        depths[index] = depth;
        if (rasterChanged) {
          card.style.borderWidth = `${rasterScale}px`;
          shadowLevel[index] = Number.NaN;
        }
        card.style.transform = `translate(-50%, -50%) translate3d(${x}px, ${offset * verticalSpacing * fit}px, 0) rotateZ(${cardTilt}deg) scale(${visualScale / rasterScale})`;
        card.style.opacity = opacity.toFixed(3);
        card.style.visibility = opacity > 0.001 ? 'visible' : 'hidden';
        const wantsPointer = opacity > 0.25;
        if (pointerOn[index] !== wantsPointer) {
          pointerOn[index] = wantsPointer;
          card.style.pointerEvents = wantsPointer ? 'auto' : 'none';
        }

        const grayEl = grayRefs.current[index];
        const dimEl = dimRefs.current[index];
        if (blur > 0.01) {
          const filter = cardFilter(level, gray, blur);
          if (card.style.filter !== filter) card.style.filter = filter;
          if (grayEl) {
            grayEl.style.opacity = '0';
            grayEl.style.visibility = 'hidden';
          }
          if (dimEl) dimEl.style.opacity = '0';
          card.style.borderColor = '';
        } else {
          if (card.style.filter !== 'none') card.style.filter = 'none';
          if (grayEl) {
            const showGray = gray > 0.001;
            grayEl.style.opacity = showGray ? gray.toFixed(3) : '0';
            grayEl.style.visibility = showGray ? 'visible' : 'hidden';
          }
          if (dimEl) dimEl.style.opacity = level < 0.999 ? (1 - level).toFixed(3) : '0';
          card.style.borderColor = `rgb(255 255 255 / ${(CARD_BORDER_ALPHA * level).toFixed(3)})`;
        }

        const nextShadow = Math.round(level * 50) / 50;
        if (shadowLevel[index] !== nextShadow) {
          shadowLevel[index] = nextShadow;
          const shadowAlpha = (CARD_SHADOW_ALPHA * nextShadow).toFixed(3);
          card.style.boxShadow = `0 ${14 * rasterScale}px ${38 * rasterScale}px rgba(8,6,18,${shadowAlpha})`;
        }
      });

      const order = depths
        .map((depth, index) => ({ depth, index }))
        .sort((a, b) => a.depth - b.depth || a.index - b.index)
        .map(slot => slot.index)
        .join(',');
      if (order !== paintedOrder) {
        paintedOrder = order;
        order.split(',').forEach((raw, rank) => {
          const card = cardRefs.current[Number(raw)];
          if (card) card.style.zIndex = String(rank + 1);
        });
      }

      if (!moving || !visibleRef.current || !tabVisible) {
        frameId = 0;
        return;
      }
      frameId = requestAnimationFrame(render);
    };

    const kick = () => {
      if (!visibleRef.current || !tabVisible || frameId) return;
      previousTime = performance.now();
      frameId = requestAnimationFrame(render);
    };
    resizeObserver.observe(root);

    const stopWatch = observeSnapPort(root, hit => {
      visibleRef.current = hit;
      if (hit) kick();
      else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    });

    const onVisibility = () => {
      tabVisible = document.visibilityState !== 'hidden';
      if (tabVisible) kick();
      else {
        cancelAnimationFrame(frameId);
        frameId = 0;
      }
    };
    document.addEventListener('visibilitychange', onVisibility);

    const handleScroll = () => {
      if (driven) {
        kick();
        return;
      }
      const nextScrollY = window.scrollY;
      const scrollDelta = nextScrollY - lastScrollY;
      lastScrollY = nextScrollY;
      if (!scrollEnabled || !visibleRef.current || scrollDelta === 0) return;
      targetProgressRef.current += clamp(
        (scrollDelta * scrollSpeedMultiplier) / Math.max(verticalSpacing * 2, 1),
        -1.5,
        1.5
      );
      kick();
    };
    const scroller: EventTarget = snapScrollRoot(root) ?? window;
    scroller.addEventListener('scroll', handleScroll, { passive: true });

    render(performance.now(), true);
    return () => {
      cancelAnimationFrame(frameId);
      resizeObserver.disconnect();
      stopWatch();
      document.removeEventListener('visibilitychange', onVisibility);
      scroller.removeEventListener('scroll', handleScroll);
    };
  }, [
    normalizedItems,
    speed,
    direction,
    animationMode,
    radius,
    perspective,
    cardWidth,
    cardHeight,
    verticalSpacing,
    cardsPerTurn,
    rotation,
    cardTilt,
    centerScale,
    focusReach,
    cardRadius,
    edgeFade,
    edgeBlur,
    grayscale,
    brightness,
    pauseOnHover,
    drivenProgressRef,
    finite
  ]);

  const rootStyle = {
    perspective: `${perspective}px`,
    cursor: animationMode === 'drag' || animationMode === 'all' ? 'grab' : 'default',
    touchAction: animationMode === 'drag' || animationMode === 'all' ? 'pan-x' : 'auto',
    userSelect: animationMode === 'drag' || animationMode === 'all' ? 'none' : 'auto'
  } as CSSProperties;

  const dragEnabled = animationMode === 'drag' || animationMode === 'all';

  const stopDragging = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }
    event.currentTarget.style.cursor = dragEnabled ? 'grab' : 'default';
  };

  const setCardRef = (index: number) => (node: HTMLAnchorElement | HTMLDivElement | null) => {
    cardRefs.current[index] = node;
  };

  const imageStyle: CSSProperties = {
    maxWidth: 'none',
    maxHeight: 'none',
    objectFit: imageFit
  };

  const itemClassName =
    'absolute left-1/2 top-1/2 block h-[var(--spiral-height)] w-[var(--spiral-width)] overflow-hidden rounded-[var(--spiral-radius)] border border-white/25 bg-white/10 shadow-[0_14px_38px_rgba(8,6,18,0.2)] [backface-visibility:hidden] [will-change:transform,opacity] motion-reduce:transition-none';

  const cardImages = (item: NormalizedItem, index: number) => (
    <>
      <img
        className="absolute inset-0 block h-full w-full select-none object-center"
        src={item.src}
        alt={item.alt}
        loading={index < 6 ? 'eager' : 'lazy'}
        draggable={false}
        style={imageStyle}
      />
      <img
        ref={node => {
          grayRefs.current[index] = node;
        }}
        className="pointer-events-none absolute inset-0 block h-full w-full select-none object-center"
        src={item.src}
        alt=""
        aria-hidden
        loading={index < 6 ? 'eager' : 'lazy'}
        draggable={false}
        style={{ ...imageStyle, filter: 'grayscale(1)', opacity: 0, visibility: 'hidden' }}
      />
      <div
        ref={node => {
          dimRefs.current[index] = node;
        }}
        className="pointer-events-none absolute inset-0 bg-black"
        style={{ opacity: 0 }}
        aria-hidden
      />
    </>
  );

  return (
    <div
      ref={rootRef}
      className={`relative isolate h-full min-h-80 w-full overflow-hidden ${className}`}
      style={rootStyle}
      onMouseEnter={() => {
        hoveredRef.current = true;
      }}
      onMouseLeave={() => {
        hoveredRef.current = false;
      }}
      onPointerDown={event => {
        if (!dragEnabled || event.button !== 0) return;
        draggingRef.current = true;
        dragMovedRef.current = false;
        lastPointerYRef.current = event.clientY;
        targetProgressRef.current = progressRef.current;
        event.currentTarget.setPointerCapture(event.pointerId);
        event.currentTarget.style.cursor = 'grabbing';
      }}
      onPointerMove={event => {
        if (!draggingRef.current) return;
        const pointerDelta = event.clientY - lastPointerYRef.current;
        lastPointerYRef.current = event.clientY;
        if (Math.abs(pointerDelta) > 0.5) dragMovedRef.current = true;
        targetProgressRef.current -= pointerDelta / Math.max(verticalSpacing, 1);
      }}
      onPointerUp={stopDragging}
      onPointerCancel={stopDragging}
      onClickCapture={event => {
        if (!dragMovedRef.current) return;
        event.preventDefault();
        event.stopPropagation();
        dragMovedRef.current = false;
      }}
    >
      <div className="absolute inset-0 [transform-style:preserve-3d]" role="list" aria-label={finite ? t('common.spiralGallery') : t('common.infiniteSpiral')}>
        {normalizedItems.map((item, index) => {
          const content = cardImages(item, index);

          return item.href ? (
            <a
              key={item.id ?? `${item.src}-${index}`}
              ref={setCardRef(index)}
              className={itemClassName}
              href={item.href}
              target={item.target}
              rel={item.target === '_blank' ? 'noreferrer' : undefined}
              role="listitem"
              aria-label={item.label ?? item.alt}
            >
              {content}
            </a>
          ) : (
            <div
              key={item.id ?? `${item.src}-${index}`}
              ref={setCardRef(index)}
              className={itemClassName}
              role="listitem"
              aria-label={item.label ?? item.alt}
            >
              {content}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default InfiniteSpiral;
