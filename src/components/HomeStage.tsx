import { useEffect, useRef, useState } from 'react';
import { useStore } from '../context/StoreContext';
import { HIGGSFIELD_ASSETS, HOME_CATEGORY_MAP } from '../data/catalog';
import type { PageRoute } from '../types';
import { SparkleIcon } from './SparkleIcon';

// Segment durations in ms: A (0->1), B (1->2), C (2->3), D (3->4)
// Refined luxury pacing while preserving exact choreography & reversibility
const SEG_DURATIONS = [2050, 860, 620, 3650];
const MIN_STEP_INTERVAL = 1100;

const HOME_NAV_LINKS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'Shop', route: 'shop' },
  { label: 'About', route: 'about' },
  { label: 'Contact', route: 'contact' },
];

const CATEGORY_ITEMS = [
  'Sapphire Pendants.',
  'Oval Solitaires.',
  'Engagement Settings.',
  'Tennis Bracelet.',
  'Halo Diamond Studs.',
  'Halo Pendant.',
  'Bridal Bands.',
  'Private Viewing Rooms.',
  'Gift Collections.',
];

// RGB values for colour interpolation
const RGB_GREY: [number, number, number] = [185, 192, 207]; // #b9c0cf
const RGB_INK: [number, number, number] = [7, 13, 28]; // #070d1c
const RGB_ACCENT: [number, number, number] = [30, 58, 138]; // #1e3a8a

// Easing and math helpers
const clamp = (v: number, min = 0, max = 1) =>
  v < min ? min : v > max ? max : v;
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const sub = (u: number, a: number, b: number) => clamp((u - a) / (b - a));
const cubic = (t: number) => 1 - Math.pow(1 - t, 3);
const quad = (t: number) => 1 - Math.pow(1 - t, 2);
const expo = (t: number) =>
  t <= 0 ? 0 : t >= 1 ? 1 : 1 - Math.pow(2, -10 * t);
const inout = (t: number) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
const smootherstep = (t: number) => t * t * t * (t * (t * 6 - 15) + 10);
const softEase = (t: number, weight = 0.38) =>
  lerp(t, smootherstep(t), weight);

const mixRgb = (
  c0: [number, number, number],
  c1: [number, number, number],
  t: number
) =>
  `rgb(${Math.round(lerp(c0[0], c1[0], t))}, ${Math.round(
    lerp(c0[1], c1[1], t)
  )}, ${Math.round(lerp(c0[2], c1[2], t))})`;

interface LayoutMetrics {
  mob: boolean;
  vw: number;
  vh: number;
  W: number;
  H: number;
  s: number;
  ox: number;
  oy: number;
  heroRingW: number;
  heroStoneX: number;
  heroStoneY: number;
  boxX: number;
  boxY: number;
  boxW: number;
  cL: { x: number; y: number; w: number; h: number };
  cR: { x: number; y: number; w: number; h: number };
  openPhotoSize: number;
  openStoneX: number;
  openStoneY: number;
  handH: number;
  handW: number;
  handX: number;
  handY: number;
  handRiseOffset: number;
}

function computeMetrics(vw: number, vh: number): LayoutMetrics {
  const mob = vw < 820 || vw < vh * 0.9;
  const W = mob ? 390 : 1440;
  const H = mob ? 844 : 900;
  const s = Math.min(vw / W, vh / H);
  const ox = (vw - W * s) / 2;
  const oy = (vh - H * s) / 2;
  const handH = mob ? 560 : 1010;
  const handW = (1360 * handH) / 2048;

  return {
    mob,
    vw,
    vh,
    W,
    H,
    s,
    ox,
    oy,
    heroRingW: mob ? 347 : 809,
    heroStoneX: mob ? 192 : 718,
    heroStoneY: mob ? 420 : 470,
    boxX: mob ? 121 : 108,
    boxY: mob ? 377 : 24,
    boxW: mob ? 340 : 888,
    cL: mob
      ? { x: 16, y: 24, w: 358, h: 392 }
      : { x: 58, y: 40, w: 649, h: 820 },
    cR: mob
      ? { x: 16, y: 428, w: 358, h: 392 }
      : { x: 734, y: 40, w: 647, h: 820 },
    openPhotoSize: mob ? 430 : 1000,
    openStoneX: mob ? 195 : 720,
    openStoneY: mob ? 440 : 470,
    handH,
    handW,
    handX: mob ? -10 : -20,
    handY: mob ? 360 : -40,
    handRiseOffset: mob ? 260 : 360,
  };
}

export function HomeStage() {
  const { navigate, addToCart, cartCount, setSearchOpen, searchOpen } =
    useStore();
  const [cartFeedback, setCartFeedback] = useState(false);

  const searchOpenRef = useRef(searchOpen);
  searchOpenRef.current = searchOpen;

  // Refs for imperative 60fps animation
  const navRef = useRef<HTMLElement>(null);
  const secRefs = useRef<(HTMLElement | null)[]>([]);
  const frameRefs = useRef<(HTMLDivElement | null)[]>([]);
  const topFrameRef = useRef<HTMLDivElement>(null);

  // Hero elements
  const ghostRef = useRef<HTMLHeadingElement>(null);
  const taglineRef = useRef<HTMLDivElement>(null);
  const scrollBtnRef = useRef<HTMLButtonElement>(null);
  const addCartRef = useRef<HTMLButtonElement>(null);

  // Travelling top-layer elements
  const ring1OuterRef = useRef<HTMLDivElement>(null);
  const ring1InnerRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const reflRef = useRef<HTMLImageElement>(null);
  const boxLipRef = useRef<HTMLImageElement>(null);
  const ring2Ref = useRef<HTMLImageElement>(null);

  // Section 2 elements
  const hlLineRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const hlBlueSpanRef = useRef<HTMLSpanElement>(null);
  const hlForSpanRef = useRef<HTMLSpanElement>(null);
  const listItemRefs = useRef<(HTMLLIElement | null)[]>([]);

  // Section 3 elements
  const cardLeftRef = useRef<HTMLDivElement>(null);
  const cardRightRef = useRef<HTMLDivElement>(null);
  const cardLeftPhotoRef = useRef<HTMLDivElement>(null);
  const cardRightPhotoRef = useRef<HTMLDivElement>(null);
  const cardLeftTitleRef = useRef<HTMLDivElement>(null);
  const cardRightTitleRef = useRef<HTMLDivElement>(null);

  // Section 4 elements
  const handRef = useRef<HTMLDivElement>(null);
  const handRingedRef = useRef<HTMLImageElement>(null);
  const copyTitleRef = useRef<HTMLHeadingElement>(null);
  const copyParaRef = useRef<HTMLParagraphElement>(null);
  const copyBtnRef = useRef<HTMLButtonElement>(null);
  const copyRuleRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const engineRef = useRef<{
    requestStep: (dir: 1 | -1) => void;
    openOvalCard: () => void;
    openRoyalCard: () => void;
  }>({
    requestStep: () => {},
    openOvalCard: () => {},
    openRoyalCard: () => {},
  });

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let metrics = computeMetrics(window.innerWidth, window.innerHeight);
    let pos = 0; // 0..4
    let ready = false;
    let animating = false;
    let rafId = 0;
    let startPos = 0;
    let targetPos = 0;
    let animSegIdx = 0;
    let animStartTime = 0;
    let animDuration = 0;
    let lastFrameTime = 0;
    let smoothPos = 0;
    let lastStepStartTime = -MIN_STEP_INTERVAL;
    let queuedDir: 1 | -1 | 0 = 0;
    let queueTimer: number | null = null;

    let wheelArmed = true;
    let wheelIdleTimer: number | null = null;
    let prevWheelAbs = 0;
    let touchStartY: number | null = null;

    let introAnims: Animation[] = [];
    let introFailsafeTimer: number | null = null;
    let destroyed = false;

    const applyFrameSizing = () => {
      metrics = computeMetrics(window.innerWidth, window.innerHeight);
      document.body.classList.toggle('mob', metrics.mob);
      document.documentElement.style.setProperty('--s', String(metrics.s));

      const frameTransform = `translate3d(${metrics.ox}px, ${metrics.oy}px, 0) scale(${metrics.s})`;
      const allFrames = [...frameRefs.current, topFrameRef.current];
      for (const f of allFrames) {
        if (!f) continue;
        f.style.width = `${metrics.W}px`;
        f.style.height = `${metrics.H}px`;
        f.style.transform = frameTransform;
      }

      const pL = cardLeftPhotoRef.current;
      if (pL) {
        const size = metrics.cL.w;
        const sx = metrics.cL.w * 0.5;
        const sy = metrics.cL.h * 0.6;
        pL.style.width = `${size}px`;
        pL.style.height = `${size}px`;
        pL.style.left = `${sx - (516 / 1024) * size}px`;
        pL.style.top = `${sy - (644 / 1024) * size}px`;
      }

      if (handRef.current) {
        handRef.current.style.width = `${metrics.handW}px`;
        handRef.current.style.height = `${metrics.handH}px`;
      }
    };

    const render = (p: number) => {
      const m = metrics;
      const uA = clamp(p);
      const uB = clamp(p - 1);
      const uC = clamp(p - 2);
      const uD = clamp(p - 3);

      const a = cubic(sub(uA, 0, 0.63));
      const b = cubic(uB);
      const c = expo(uC);
      const d = quad(sub(uD, 0, 0.52));

      const Y = [
        -m.vh * a,
        m.vh * (1 - a) - m.vh * b,
        m.vh * (1 - b) - m.vh * d,
        m.vh * (1 - d),
      ];

      for (let i = 0; i < 4; i++) {
        const el = secRefs.current[i];
        if (!el) continue;
        el.style.transform = `translate3d(0, ${Y[i]}px, 0)`;
        el.style.visibility = Math.abs(Y[i]) >= m.vh ? 'hidden' : 'visible';
      }

      const nav = navRef.current;
      if (nav && ready) {
        let navOp = 1;
        if (p < 1) {
          navOp = 1 - sub(uA, 0, 0.25);
        } else if (p < 2) {
          navOp = 0;
        } else if (p < 3) {
          navOp = c;
        } else {
          navOp = 1 - sub(uD, 0, 0.2);
        }
        nav.style.opacity = String(navOp);
        nav.style.visibility = navOp <= 0.002 ? 'hidden' : 'visible';
        nav.style.pointerEvents = navOp > 0.35 ? 'auto' : 'none';
      }

      if (scrollBtnRef.current) {
        scrollBtnRef.current.style.pointerEvents =
          p < 0.2 && ready ? 'auto' : 'none';
      }
      if (addCartRef.current) {
        addCartRef.current.style.pointerEvents =
          p < 0.2 && ready ? 'auto' : 'none';
      }

      const r = cubic(sub(uA, 0.03, 0.66));
      const boxStoneX = m.boxX + (1020 / 2048) * m.boxW;
      const boxStoneY = m.boxY + (1059 / 2048) * m.boxW;
      const boxRing1W = ((721 / 2048) * m.boxW) / (1772 / 2048);

      const ring1Outer = ring1OuterRef.current;
      if (ring1Outer) {
        if (p < 2) {
          const cx = lerp(m.heroStoneX, boxStoneX, r);
          const cy = lerp(m.heroStoneY, boxStoneY + Y[1] / m.s, r);
          const w = lerp(m.heroRingW, boxRing1W, r);
          const k = w / 1000;
          const x = cx - (1013 / 2048) * w;
          const y = cy - (800 / 2048) * w;
          ring1Outer.style.visibility = 'visible';
          ring1Outer.style.opacity = '1';
          ring1Outer.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${k})`;
        } else {
          ring1Outer.style.visibility = 'hidden';
          ring1Outer.style.opacity = '0';
        }
      }

      if (glowRef.current && ready) {
        glowRef.current.style.opacity = String(lerp(1, 0.5, r));
      }
      if (reflRef.current) {
        reflRef.current.style.opacity = String(0.32 * (1 - sub(r, 0, 1 / 3)));
      }

      const lip = boxLipRef.current;
      if (lip) {
        if (p < 2 && r > 0.8) {
          lip.style.visibility = 'visible';
          lip.style.opacity = String(sub(r, 0.8, 0.97));
          lip.style.transform = `translate3d(0, ${Y[1] / m.s}px, 0)`;
        } else {
          lip.style.visibility = 'hidden';
          lip.style.opacity = '0';
        }
      }

      const hlVis = sub(uA, 0.57, 0.6);
      const lineTargets: (readonly [number, number, number] | 'split')[] = [
        RGB_INK,
        RGB_INK,
        RGB_ACCENT,
        'split',
        RGB_INK,
      ];
      for (let i = 0; i < 5; i++) {
        const lineEl = hlLineRefs.current[i];
        if (!lineEl) continue;
        lineEl.style.opacity = String(hlVis);
        const fillT = sub(uA, 0.6 + 0.06 * i, 0.76 + 0.06 * i);
        const target = lineTargets[i];
        if (target === 'split') {
          if (hlBlueSpanRef.current) {
            hlBlueSpanRef.current.style.color = mixRgb(
              RGB_GREY,
              RGB_ACCENT,
              fillT
            );
          }
          if (hlForSpanRef.current) {
            hlForSpanRef.current.style.color = mixRgb(RGB_GREY, RGB_INK, fillT);
          }
        } else {
          lineEl.style.color = mixRgb(
            RGB_GREY,
            target as [number, number, number],
            fillT
          );
        }
      }

      for (let i = 0; i < CATEGORY_ITEMS.length; i++) {
        const li = listItemRefs.current[i];
        if (!li) continue;
        const lt = cubic(sub(uA, 0.66 + 0.02 * i, 0.84 + 0.02 * i));
        li.style.opacity = String(lt);
        li.style.transform = `translate3d(0, ${(1 - lt) * 14}px, 0)`;
        li.style.pointerEvents = lt > 0.6 && p >= 0.8 && p <= 1.2 ? 'auto' : 'none';
      }

      const cardL = cardLeftRef.current;
      if (cardL) {
        const tx = -(m.cL.x + m.cL.w + 40) * c;
        cardL.style.transform = `translate3d(${tx}px, 0, 0)`;
        cardL.style.opacity = String(1 - c);
        cardL.style.cursor = p === 2 ? 'pointer' : 'default';
        cardL.dataset.interactive = p === 2 ? 'true' : 'false';
      }

      const cardR = cardRightRef.current;
      if (cardR) {
        const rx = lerp(m.cR.x, -m.ox / m.s, c);
        const ry = lerp(m.cR.y, -m.oy / m.s, c);
        const rw = lerp(m.cR.w, m.vw / m.s, c);
        const rh = lerp(m.cR.h, m.vh / m.s, c);
        cardR.style.left = `${rx}px`;
        cardR.style.top = `${ry}px`;
        cardR.style.width = `${rw}px`;
        cardR.style.height = `${rh}px`;
        cardR.style.borderRadius = `${24 * (1 - c)}px`;
        cardR.style.borderColor = `rgba(255, 255, 255, ${0.2 * (1 - c)})`;
        cardR.style.cursor = p === 2 ? 'pointer' : 'default';
        cardR.dataset.interactive = p === 2 ? 'true' : 'false';

        const pR = cardRightPhotoRef.current;
        if (pR) {
          const size = lerp(m.cR.w, m.openPhotoSize, c);
          const sx = lerp(m.cR.x + m.cR.w * 0.5, m.openStoneX, c) - rx;
          const sy = lerp(m.cR.y + m.cR.h * 0.6, m.openStoneY, c) - ry;
          pR.style.width = `${size}px`;
          pR.style.height = `${size}px`;
          pR.style.left = `${sx - (490 / 1024) * size}px`;
          pR.style.top = `${sy - (618 / 1024) * size}px`;
          pR.style.opacity = String(1 - sub(uD, 0, 0.03));
        }
      }

      const titleOp = 1 - clamp(1.6 * c);
      if (cardLeftTitleRef.current) {
        cardLeftTitleRef.current.style.opacity = String(titleOp);
      }
      if (cardRightTitleRef.current) {
        cardRightTitleRef.current.style.opacity = String(titleOp);
      }

      const rise = cubic(sub(uD, 0.06, 0.5));
      const settle = inout(sub(uD, 0.64, 0.86));
      const hScaleMult = lerp(0.8, 1, settle);
      const sBase = m.handH / 2048;
      const ax = 602 * sBase;
      const ay = m.handH;

      const bcX = lerp(m.W / 2, m.handX + ax, settle);
      const bcY = m.handY + m.handH + m.handRiseOffset * (1 - rise);
      const handScale = sBase * hScaleMult;

      const handEl = handRef.current;
      if (handEl) {
        handEl.style.transformOrigin = `${ax}px ${ay}px`;
        handEl.style.transform = `translate3d(${bcX - ax}px, ${
          bcY - ay
        }px, 0) scale(${hScaleMult})`;
      }

      const land = sub(uD, 0.5, 0.56);
      if (handRingedRef.current) {
        handRingedRef.current.style.opacity = String(land);
      }

      const ring2 = ring2Ref.current;
      if (ring2) {
        if (uD > 0) {
          const t = cubic(sub(uD, 0, 0.52));
          const ring2Op = Math.min(sub(uD, 0, 0.025), 1 - land);

          if (ring2Op <= 0.001) {
            ring2.style.visibility = 'hidden';
            ring2.style.opacity = '0';
          } else {
            const startStoneX = m.openStoneX;
            const startStoneY = m.openStoneY + Y[2] / m.s;
            const startBoxSize =
              ((676 / 1024) * m.openPhotoSize) / (1732 / 2048);

            const handStoneX = bcX + (856 - 602) * handScale;
            const handStoneY = bcY + (782 - 2048) * handScale;
            const handStoneW = 80 * handScale;
            const endBoxSize = handStoneW / (700 / 2048);

            const r2StoneX = lerp(startStoneX, handStoneX, t);
            const r2StoneY = lerp(startStoneY, handStoneY, t);
            const r2Size = lerp(startBoxSize, endBoxSize, t);
            const k = r2Size / 1000;
            const rx = r2StoneX - (1016 / 2048) * r2Size;
            const ry = r2StoneY - (997 / 2048) * r2Size;

            ring2.style.visibility = 'visible';
            ring2.style.opacity = String(ring2Op);
            ring2.style.transform = `translate3d(${rx}px, ${ry}px, 0) scale(${k})`;
          }
        } else {
          ring2.style.visibility = 'hidden';
          ring2.style.opacity = '0';
        }
      }

      const copyStages: [HTMLElement | null, number, number][] = [
        [copyTitleRef.current, 0.8, 0.92],
        [copyParaRef.current, 0.83, 0.95],
        [copyBtnRef.current, 0.86, 0.98],
        [copyRuleRef.current, 0.88, 1.0],
        [footerRef.current, 0.89, 1.0],
      ];
      for (const [el, s0, s1] of copyStages) {
        if (!el) continue;
        const ct = cubic(sub(uD, s0, s1));
        el.style.opacity = String(ct);
        el.style.transform = `translate3d(0, ${(1 - ct) * 24}px, 0)`;
      }
      if (copyBtnRef.current) {
        copyBtnRef.current.style.pointerEvents = uD > 0.9 ? 'auto' : 'none';
      }
      if (footerRef.current) {
        footerRef.current.style.pointerEvents = uD > 0.9 ? 'auto' : 'none';
      }
    };

    const scheduleQueuedStep = () => {
      if (queuedDir === 0 || animating) return;
      const elapsed = performance.now() - lastStepStartTime;
      const wait = Math.max(0, MIN_STEP_INTERVAL - elapsed);
      if (queueTimer !== null) {
        window.clearTimeout(queueTimer);
      }
      queueTimer = window.setTimeout(() => {
        queueTimer = null;
        if (destroyed || animating || queuedDir === 0) return;
        const dir = queuedDir;
        queuedDir = 0;
        startStep(dir);
      }, wait);
    };

    const tick = (now: number) => {
      if (destroyed) return;
      const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
      lastFrameTime = now;

      const rawT = clamp((now - animStartTime) / animDuration);
      const easeWeight = animSegIdx === 1 ? 0.48 : animSegIdx === 2 ? 0.22 : 0.36;
      const easedT = softEase(rawT, easeWeight);
      const desiredPos = lerp(startPos, targetPos, easedT);

      const damp = 1 - Math.exp(-22 * dt);
      smoothPos += (desiredPos - smoothPos) * damp;
      pos = smoothPos;
      render(pos);

      const settled = rawT >= 1 && Math.abs(targetPos - smoothPos) < 0.0004;
      if (!settled) {
        rafId = window.requestAnimationFrame(tick);
      } else {
        pos = targetPos;
        smoothPos = targetPos;
        animating = false;
        render(pos);
        if (queuedDir !== 0) {
          scheduleQueuedStep();
        }
      }
    };

    const startStep = (dir: 1 | -1) => {
      const baseInt = Math.round(pos);
      const next = clamp(baseInt + dir, 0, 4);
      if (next === baseInt) return;

      lastStepStartTime = performance.now();

      if (prefersReduced) {
        pos = next;
        smoothPos = next;
        render(pos);
        return;
      }

      animSegIdx = dir === 1 ? baseInt : next;
      startPos = pos;
      smoothPos = pos;
      targetPos = next;
      animDuration = SEG_DURATIONS[animSegIdx];
      animStartTime = lastStepStartTime;
      lastFrameTime = lastStepStartTime;
      animating = true;
      rafId = window.requestAnimationFrame(tick);
    };

    const requestStep = (dir: 1 | -1) => {
      if (!ready || searchOpenRef.current) return;
      if (prefersReduced) {
        startStep(dir);
        return;
      }
      const elapsed = performance.now() - lastStepStartTime;
      if (animating || elapsed < MIN_STEP_INTERVAL) {
        queuedDir = dir;
        if (!animating) {
          scheduleQueuedStep();
        }
        return;
      }
      startStep(dir);
    };

    const openOvalCard = () => {
      if (!ready || pos !== 2 || searchOpenRef.current) return;
      requestStep(1);
    };

    const openRoyalCard = () => {
      if (!ready || pos !== 2 || searchOpenRef.current) return;
      navigate('product', { productId: 'royal-halo-ring' });
    };

    engineRef.current = { requestStep, openOvalCard, openRoyalCard };

    applyFrameSizing();

    const commitFinalIntroStyles = () => {
      if (introFailsafeTimer !== null) {
        window.clearTimeout(introFailsafeTimer);
        introFailsafeTimer = null;
      }
      for (const anim of introAnims) {
        try {
          anim.cancel();
        } catch {
          // ignore
        }
      }
      introAnims = [];

      const opacityEls = [
        navRef.current,
        taglineRef.current,
        scrollBtnRef.current,
        addCartRef.current,
        ghostRef.current,
      ];
      for (const el of opacityEls) {
        if (el) el.style.opacity = '1';
      }
      if (ring1InnerRef.current) {
        ring1InnerRef.current.style.opacity = '1';
        ring1InnerRef.current.style.transform = '';
        ring1InnerRef.current.style.filter = '';
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = '1';
        glowRef.current.style.transform = 'translate(-50%, -50%) scale(1)';
      }

      ready = true;
      render(pos);
    };

    if (prefersReduced) {
      commitFinalIntroStyles();
    } else {
      const initialHidden = [
        navRef.current,
        taglineRef.current,
        scrollBtnRef.current,
        addCartRef.current,
        ghostRef.current,
        ring1InnerRef.current,
        glowRef.current,
      ];
      for (const el of initialHidden) {
        if (el) el.style.opacity = '0';
      }
      render(0);

      const waitFonts = document.fonts
        ? document.fonts.ready
        : Promise.resolve();
      const urls = Object.values(HIGGSFIELD_ASSETS);
      const waitImgs = Promise.all(
        urls.map((src) => {
          const img = new Image();
          img.src = src;
          return img.decode
            ? img.decode().catch(() => {})
            : new Promise<void>((res) => {
                img.onload = () => res();
                img.onerror = () => res();
              });
        })
      );
      const timeout = new Promise<void>((res) => {
        window.setTimeout(res, 4000);
      });

      Promise.race([Promise.all([waitFonts, waitImgs]), timeout]).then(() => {
        if (destroyed) return;

        const play = (
          el: Element | null,
          keyframes: Keyframe[],
          options: KeyframeAnimationOptions
        ) => {
          if (!el) return;
          const a = el.animate(keyframes, { ...options, fill: 'both' });
          introAnims.push(a);
          return a;
        };

        play(navRef.current, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 420,
          delay: 60,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        });
        play(taglineRef.current, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 420,
          delay: 110,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        });
        play(scrollBtnRef.current, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 420,
          delay: 160,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        });
        play(addCartRef.current, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 420,
          delay: 200,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        });
        play(ring1InnerRef.current, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 200,
          delay: 430,
          easing: 'linear',
        });
        play(
          ring1InnerRef.current,
          [
            { transform: 'translateY(8.5%)', filter: 'brightness(0.6)' },
            { transform: 'translateY(0%)', filter: 'brightness(1)' },
          ],
          {
            duration: 720,
            delay: 560,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }
        );
        play(
          glowRef.current,
          [
            { opacity: 0, transform: 'translate(-50%, -50%) scale(0.84)' },
            { opacity: 1, transform: 'translate(-50%, -50%) scale(1)' },
          ],
          {
            duration: 900,
            delay: 430,
            easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          }
        );
        play(ghostRef.current, [{ opacity: 0 }, { opacity: 1 }], {
          duration: 720,
          delay: 520,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
        });

        Promise.all(introAnims.map((a) => a.finished.catch(() => {}))).then(
          () => {
            if (!destroyed && !ready) commitFinalIntroStyles();
          }
        );

        introFailsafeTimer = window.setTimeout(() => {
          if (!destroyed && !ready) commitFinalIntroStyles();
        }, 2500);
      });
    }

    const onResize = () => {
      applyFrameSizing();
      render(pos);
    };

    const onWheel = (e: WheelEvent) => {
      if (searchOpenRef.current) return;
      e.preventDefault();
      const absDelta = Math.abs(e.deltaY);

      if (wheelIdleTimer !== null) {
        window.clearTimeout(wheelIdleTimer);
      }
      wheelIdleTimer = window.setTimeout(() => {
        wheelArmed = true;
        prevWheelAbs = 0;
        wheelIdleTimer = null;
      }, 300);

      const sinceStep = performance.now() - lastStepStartTime;
      if (
        !wheelArmed &&
        absDelta >= 20 &&
        prevWheelAbs > 0 &&
        absDelta > 1.8 * prevWheelAbs &&
        sinceStep >= 600
      ) {
        wheelArmed = true;
      }

      prevWheelAbs = absDelta;

      if (!ready) return;

      if (wheelArmed && absDelta > 4) {
        wheelArmed = false;
        requestStep(e.deltaY > 0 ? 1 : -1);
      }
    };

    const onTouchStart = (e: TouchEvent) => {
      if (searchOpenRef.current) return;
      if (e.touches.length === 1) {
        touchStartY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e: TouchEvent) => {
      if (searchOpenRef.current) return;
      e.preventDefault();
    };

    const onTouchEnd = (e: TouchEvent) => {
      if (searchOpenRef.current) return;
      if (touchStartY === null || e.changedTouches.length === 0) return;
      const dy = touchStartY - e.changedTouches[0].clientY;
      touchStartY = null;
      if (Math.abs(dy) > 40) {
        requestStep(dy > 0 ? 1 : -1);
      }
    };

    const onKeyDown = (e: KeyboardEvent) => {
      if (searchOpenRef.current) return;
      if (
        e.key === 'ArrowDown' ||
        e.key === 'PageDown' ||
        e.key === ' '
      ) {
        const tag = (e.target as HTMLElement | null)?.tagName;
        if (e.key === ' ' && (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT')) {
          return;
        }
        e.preventDefault();
        requestStep(1);
      } else if (e.key === 'ArrowUp' || e.key === 'PageUp') {
        e.preventDefault();
        requestStep(-1);
      }
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('wheel', onWheel, { passive: false });
    window.addEventListener('touchstart', onTouchStart, { passive: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false });
    window.addEventListener('touchend', onTouchEnd, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      destroyed = true;
      window.cancelAnimationFrame(rafId);
      if (queueTimer !== null) window.clearTimeout(queueTimer);
      if (wheelIdleTimer !== null) window.clearTimeout(wheelIdleTimer);
      if (introFailsafeTimer !== null) window.clearTimeout(introFailsafeTimer);
      for (const a of introAnims) {
        try {
          a.cancel();
        } catch {
          // ignore
        }
      }
      document.body.classList.remove('mob');
      window.removeEventListener('resize', onResize);
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('touchstart', onTouchStart);
      window.removeEventListener('touchmove', onTouchMove);
      window.removeEventListener('touchend', onTouchEnd);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [navigate]);

  const handleHeroAddToCart = () => {
    addToCart('oval-cut-solitaire', '6', 1);
    setCartFeedback(true);
    window.setTimeout(() => setCartFeedback(false), 1800);
  };

  const handleSection4BuyNow = () => {
    addToCart('oval-cut-solitaire', '6', 1);
    navigate('checkout');
  };

  const handleCategoryClick = (label: string) => {
    const target = HOME_CATEGORY_MAP[label];
    if (target === 'contact') {
      navigate('contact');
    } else {
      navigate('shop', { category: target || 'all' });
    }
  };

  return (
    <>
      <main className="stage" aria-label="Sapheira Sapphire Ring Journey">
        {/* Section 1 — Hero (dark) */}
        <section
          className="sec sec-dark"
          ref={(el) => {
            secRefs.current[0] = el;
          }}
        >
          <div
            className="frame"
            ref={(el) => {
              frameRefs.current[0] = el;
            }}
          >
            <h1 className="hero-ghost" ref={ghostRef}>
              Sapphires
            </h1>

            <div className="hero-tagline" ref={taglineRef}>
              <span className="hero-tagline-line" aria-hidden="true" />
              <span className="hero-tagline-text">
                Rare blue sapphires, yours
              </span>
            </div>

            <button
              type="button"
              className="hero-scroll-btn"
              ref={scrollBtnRef}
              aria-label="Scroll to ring box"
              onClick={() => engineRef.current.requestStep(1)}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <line x1="12" y1="4" x2="12" y2="20" />
                <polyline points="6 14 12 20 18 14" />
              </svg>
            </button>

            <button
              type="button"
              className="hero-cta"
              ref={addCartRef}
              onClick={handleHeroAddToCart}
            >
              {cartFeedback ? 'Added to Bag' : 'Add to Cart'}
            </button>
          </div>
        </section>

        {/* Section 2 — Ring box + headline (light) */}
        <section
          className="sec sec-light"
          ref={(el) => {
            secRefs.current[1] = el;
          }}
        >
          <div
            className="frame"
            ref={(el) => {
              frameRefs.current[1] = el;
            }}
          >
            <ul className="sec2-list">
              {CATEGORY_ITEMS.map((label, i) => (
                <li
                  key={label}
                  ref={(el) => {
                    listItemRefs.current[i] = el;
                  }}
                >
                  <button
                    type="button"
                    onClick={() => handleCategoryClick(label)}
                    className="sec2-list-btn"
                  >
                    <span className="sec2-list-label">{label}</span>
                    <span className="sec2-list-rule" aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>

            <img
              className="sec2-box"
              src={HIGGSFIELD_ASSETS.box}
              alt="Open round navy velvet ring box holding the sapphire ring"
              draggable={false}
              referrerPolicy="no-referrer"
            />

            <h2
              className="sec2-headline"
              aria-label="Brilliance in blue for you."
            >
              <span
                className="sec2-hl-line"
                ref={(el) => {
                  hlLineRefs.current[0] = el;
                }}
              >
                BRILLI
              </span>
              <span
                className="sec2-hl-line"
                ref={(el) => {
                  hlLineRefs.current[1] = el;
                }}
              >
                ANCE
              </span>
              <span
                className="sec2-hl-line"
                ref={(el) => {
                  hlLineRefs.current[2] = el;
                }}
              >
                IN B
              </span>
              <span
                className="sec2-hl-line"
                ref={(el) => {
                  hlLineRefs.current[3] = el;
                }}
              >
                <span ref={hlBlueSpanRef}>LUE</span>
                <span ref={hlForSpanRef}> FOR</span>
              </span>
              <span
                className="sec2-hl-line"
                ref={(el) => {
                  hlLineRefs.current[4] = el;
                }}
              >
                YOU.
              </span>
            </h2>
          </div>
        </section>

        {/* Section 3 — Two product cards (dark) */}
        <section
          className="sec sec-dark"
          ref={(el) => {
            secRefs.current[2] = el;
          }}
        >
          <div
            className="frame"
            ref={(el) => {
              frameRefs.current[2] = el;
            }}
          >
            {/* Left card: Royal */}
            <div
              className="sec3-card sec3-card-left"
              ref={cardLeftRef}
              role="button"
              tabIndex={0}
              aria-label="View Royal Halo ring details"
              onClick={() => engineRef.current.openRoyalCard()}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  engineRef.current.openRoyalCard();
                }
              }}
            >
              <div className="sec3-title-block" ref={cardLeftTitleRef}>
                <h3>Royal</h3>
                <div className="sec3-subtitle">Halo Setting</div>
              </div>
              <div
                className="sec3-photo"
                ref={cardLeftPhotoRef}
                style={{
                  backgroundImage: `url("${HIGGSFIELD_ASSETS.cards}")`,
                  backgroundPosition: '0% 0%',
                }}
                aria-hidden="true"
              />
            </div>

            {/* Right card: Oval Cut */}
            <div
              className="sec3-card sec3-card-right"
              ref={cardRightRef}
              role="button"
              tabIndex={0}
              aria-label="Open the Oval Cut ring"
              onClick={() => engineRef.current.openOvalCard()}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  engineRef.current.openOvalCard();
                }
              }}
            >
              <div className="sec3-title-block" ref={cardRightTitleRef}>
                <h3>Oval Cut</h3>
                <div className="sec3-subtitle">Oval Setting</div>
              </div>
              <div
                className="sec3-photo"
                ref={cardRightPhotoRef}
                style={{
                  backgroundImage: `url("${HIGGSFIELD_ASSETS.cards}")`,
                  backgroundPosition: '100% 0%',
                }}
                aria-hidden="true"
              />
            </div>
          </div>
        </section>

        {/* Section 4 — Ring on the hand (light) */}
        <section
          className="sec sec-light"
          ref={(el) => {
            secRefs.current[3] = el;
          }}
        >
          <div
            className="frame"
            ref={(el) => {
              frameRefs.current[3] = el;
            }}
          >
            <div className="sec4-hand" ref={handRef}>
              <img
                src={HIGGSFIELD_ASSETS.handBare}
                alt="Hand ready to wear the sapphire ring"
                draggable={false}
                referrerPolicy="no-referrer"
              />
              <img
                className="sec4-hand-ringed"
                ref={handRingedRef}
                src={HIGGSFIELD_ASSETS.hand}
                alt="Hand wearing the Sapheira royal-blue sapphire ring"
                draggable={false}
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="sec4-copy">
              <h2 ref={copyTitleRef}>Sapheira</h2>
              <p ref={copyParaRef}>
                A rare blue. A timeless design. Sapheira brings together
                exceptional gemstones and masterly craftsmanship, creating fine
                jewellery for life&apos;s most meaningful moments, hand-set in
                platinum and made to last forever.
              </p>
              <button
                type="button"
                className="sec4-buy-btn"
                ref={copyBtnRef}
                onClick={handleSection4BuyNow}
              >
                Buy now
              </button>
            </div>

            <div className="sec4-rule" ref={copyRuleRef} aria-hidden="true" />

            <footer className="sapheira-footer" ref={footerRef}>
              <span className="footer-brand">
                <SparkleIcon />
                <span>Sapheira</span>
              </span>
              <span className="footer-credit">
                Developed by{' '}
                <a
                  href="https://nexorawebz.com"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Nexorawebz
                </a>
              </span>
            </footer>
          </div>
        </section>
      </main>

      {/* Top layer for travelling elements */}
      <div className="top-layer" aria-hidden="true">
        <div className="frame" ref={topFrameRef}>
          <div className="ring1-outer" ref={ring1OuterRef}>
            <div className="ring1-inner" ref={ring1InnerRef}>
              <div className="ring1-glow" ref={glowRef} />
              <img
                className="ring1-reflection"
                ref={reflRef}
                src={HIGGSFIELD_ASSETS.ring}
                alt=""
                draggable={false}
                referrerPolicy="no-referrer"
              />
              <img
                className="ring1-img"
                src={HIGGSFIELD_ASSETS.ring}
                alt="Sapheira royal-blue oval sapphire ring"
                draggable={false}
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          <img
            className="box-front-lip"
            ref={boxLipRef}
            src={HIGGSFIELD_ASSETS.box}
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
          />

          <img
            className="ring2"
            ref={ring2Ref}
            src={HIGGSFIELD_ASSETS.oval}
            alt=""
            draggable={false}
            referrerPolicy="no-referrer"
          />
        </div>
      </div>

      {/* Home Stage Fixed Navigation (choreographed fade with stage progress) */}
      <header className="sapheira-nav" ref={navRef}>
        <button
          type="button"
          className="nav-logo"
          onClick={() => navigate('home')}
        >
          <SparkleIcon />
          <span>Sapheira</span>
        </button>

        <nav className="nav-links" aria-label="Primary">
          {HOME_NAV_LINKS.map((item) => (
            <button
              key={item.route}
              type="button"
              className={`nav-link${item.route === 'home' ? ' is-active' : ''}`}
              onClick={() => navigate(item.route)}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="nav-icons">
          <button
            type="button"
            className="nav-icon-btn"
            aria-label="Search collection"
            onClick={(e) => {
              e.currentTarget.blur();
              setSearchOpen(true);
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <line x1="16" y1="16" x2="20" y2="20" />
            </svg>
          </button>
          <button
            type="button"
            className="nav-icon-btn relative"
            aria-label={`Open shopping bag, ${cartCount} items`}
            onClick={(e) => {
              e.currentTarget.blur();
              navigate('cart');
            }}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M6 7h12l1 13H5L6 7z" />
              <path d="M9 7a3 3 0 0 1 6 0" />
            </svg>
            {cartCount > 0 && <span className="nav-bag-badge">{cartCount}</span>}
          </button>
        </div>
      </header>
    </>
  );
}
