import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';
import '../styles/scroll-3d.css';
import { scrollToElement } from './scroll-target';

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;
let ctx: gsap.Context | null = null;
let started = false;
let anchorsBound = false;

const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

const isInitiallyVisible = (el: Element) => el.getBoundingClientRect().top < window.innerHeight * 0.9;

const isProtected = (el: Element) =>
  el.tagName === 'H1' ||
  el.closest('h1, #hero, [data-site-header], footer, [data-no-scroll-reveal]') !== null ||
  el.querySelector('h1') !== null;

const tick = (time: number) => lenis?.raf(time * 1000);

/** Gentle fade-in presets — no perspective, rotation, or scroll-scrub depth. */
const revealFrom: Record<string, gsap.TweenVars> = {
  up: { y: 22 },
  left: { x: -18, y: 14 },
  right: { x: 18, y: 14 },
  scale: { y: 12, scale: 0.98 },
  '3d': { y: 22 },
};

const legacyRevealMap: Record<string, keyof typeof revealFrom> = {
  up: 'up',
  left: 'left',
  right: 'right',
  scale: 'scale',
  '3d': 'up',
};

function fadeReveal(
  el: HTMLElement,
  variant: keyof typeof revealFrom = 'up',
  options?: { trigger?: Element; start?: string; delay?: number; duration?: number },
) {
  if (isProtected(el) || isInitiallyVisible(el)) return;
  el.classList.add('scroll-reveal-target');

  const motion = revealFrom[variant] ?? revealFrom.up;
  gsap.from(el, {
    opacity: 0,
    ...motion,
    duration: options?.duration ?? 0.65,
    delay: options?.delay ?? 0,
    ease: 'power2.out',
    immediateRender: false,
    scrollTrigger: {
      trigger: options?.trigger ?? el,
      start: options?.start ?? 'top 88%',
      once: true,
    },
  });
}

function setupReveals() {
  gsap.utils.toArray<HTMLElement>('[data-reveal]').forEach((el) => {
    const key = el.dataset.reveal ?? 'up';
    fadeReveal(el, legacyRevealMap[key] ?? 'up');
  });
}

function setupStagger() {
  gsap.utils.toArray<HTMLElement>('[data-reveal-stagger]').forEach((group) => {
    const items = Array.from(group.children).filter(
      (node): node is HTMLElement => node instanceof HTMLElement,
    );
    if (!items.length || isProtected(group) || isInitiallyVisible(group)) return;

    items.forEach((item) => item.classList.add('scroll-reveal-target'));
    gsap.from(items, {
      opacity: 0,
      y: 20,
      duration: 0.6,
      ease: 'power2.out',
      stagger: 0.08,
      immediateRender: false,
      scrollTrigger: { trigger: group, start: 'top 86%', once: true },
    });
  });
}

function setupProductShowcaseRows() {
  gsap.utils.toArray<HTMLElement>('.home-product-showcase__row').forEach((row) => {
    if (isProtected(row) || isInitiallyVisible(row)) return;
    const media = row.querySelector<HTMLElement>('.home-product-showcase__media');
    const copy = row.querySelector<HTMLElement>('.home-product-showcase__copy');
    if (media) fadeReveal(media, 'up', { trigger: row });
    if (copy) fadeReveal(copy, 'up', { trigger: row, delay: 0.05 });
  });
}

function setupForumCards() {
  gsap.utils.toArray<HTMLElement>('[data-forum-card]').forEach((card, index) => {
    fadeReveal(card, 'up', { delay: (index % 6) * 0.04 });
  });
}

function setupContentCardsAndPills() {
  gsap.utils.toArray<HTMLElement>('[data-content-body] .content-link-grid').forEach((grid) => {
    const cards = Array.from(grid.querySelectorAll<HTMLElement>('.content-link-card'));
    if (!cards.length || isInitiallyVisible(grid)) return;
    cards.forEach((card) => card.classList.add('scroll-reveal-target'));
    gsap.from(cards, {
      opacity: 0,
      y: 18,
      duration: 0.55,
      ease: 'power2.out',
      stagger: 0.06,
      immediateRender: false,
      scrollTrigger: { trigger: grid, start: 'top 88%', once: true },
    });
  });

  gsap.utils.toArray<HTMLElement>('[data-content-body] .content-pill-row').forEach((row) => {
    const pills = Array.from(row.querySelectorAll<HTMLElement>('.content-pill'));
    if (!pills.length || isInitiallyVisible(row)) return;
    pills.forEach((pill) => pill.classList.add('scroll-reveal-target'));
    gsap.from(pills, {
      opacity: 0,
      y: 12,
      duration: 0.5,
      ease: 'power2.out',
      stagger: 0.05,
      immediateRender: false,
      scrollTrigger: { trigger: row, start: 'top 90%', once: true },
    });
  });
}

function setupMarkdownMotion() {
  const fadeBlock = (el: HTMLElement, vars: gsap.TweenVars) => {
    if (isProtected(el) || isInitiallyVisible(el)) return;
    el.classList.add('scroll-reveal-target');
    gsap.from(el, {
      opacity: 0,
      ...vars,
      duration: 0.6,
      ease: 'power2.out',
      immediateRender: false,
      scrollTrigger: { trigger: el, start: 'top 88%', once: true },
    });
  };

  gsap.utils.toArray<HTMLElement>('[data-content-body] h2, [data-content-body] h3').forEach((el) => {
    fadeBlock(el, { y: 18 });
  });

  gsap.utils.toArray<HTMLElement>(
    '[data-content-body] figure, [data-content-body] .forum-hub-figure',
  ).forEach((el) => {
    fadeBlock(el, { y: 16, scale: 0.99 });
  });

  gsap.utils.toArray<HTMLElement>(
    '[data-content-body] img:not(.content-link-card__media img)',
  ).forEach((el) => {
    if (isProtected(el) || isInitiallyVisible(el) || el.closest('.content-link-card')) return;
    if (el.closest('figure, .forum-hub-figure')) return;
    fadeBlock(el, { y: 14, scale: 0.99 });
  });
}

function setupParallax() {
  gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
    if (isProtected(el) || el.closest('#hero')) return;
    const amount = Math.min(parseFloat(el.dataset.parallax || '') || 6, 10);
    gsap.fromTo(
      el,
      { yPercent: -amount * 0.5 },
      {
        yPercent: amount * 0.5,
        ease: 'none',
        scrollTrigger: {
          trigger: el.parentElement ?? el,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      },
    );
  });
}

function setupAnchorNavigation() {
  if (anchorsBound) return;
  anchorsBound = true;
  document.addEventListener('click', (event) => {
    if (!lenis) return;
    const target = event.target;
    if (!(target instanceof Element)) return;

    const link = target.closest<HTMLAnchorElement>('a[href^="#"]');
    if (!link || link.getAttribute('href') === '#') return;
    const hash = link.getAttribute('href')!.slice(1);
    const el = document.getElementById(hash);
    if (!el) return;
    event.preventDefault();
    scrollToElement(el);
  });
}

function markNativeScrollers() {
  document
    .querySelectorAll<HTMLElement>(
      '.content-markdown table, .content-markdown pre, [data-native-scroll]',
    )
    .forEach((el) => {
      el.setAttribute('data-lenis-prevent', '');
    });
}

function startMotion() {
  if (started || prefersReducedMotion()) return;
  started = true;
  markNativeScrollers();

  lenis = new Lenis({
    lerp: 0.085,
    smoothWheel: true,
  });
  window.__lenis = lenis;
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  ctx = gsap.context(() => {
    setupReveals();
    setupStagger();
    setupProductShowcaseRows();
    setupContentCardsAndPills();
    setupForumCards();
    setupMarkdownMotion();
    setupParallax();
  });

  setupAnchorNavigation();
  window.addEventListener(
    'load',
    () => {
      ScrollTrigger.refresh();
      ScrollTrigger.getAll().forEach((trigger) => {
        const target = trigger.trigger;
        if (!(target instanceof Element) || !isInitiallyVisible(target)) return;
        if (target.hasAttribute('data-parallax') || target.querySelector('[data-parallax]')) return;
        if (trigger.scrub) return;
        trigger.animation?.progress(1);
        trigger.kill();
      });
    },
    { once: true },
  );
}

export function initMotion() {
  if (prefersReducedMotion()) return;
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startMotion, { once: true });
  } else {
    startMotion();
  }
}

export function destroyMotion() {
  ctx?.revert();
  ctx = null;
  if (lenis) {
    gsap.ticker.remove(tick);
    lenis.destroy();
    lenis = null;
    window.__lenis = undefined;
  }
  started = false;
}