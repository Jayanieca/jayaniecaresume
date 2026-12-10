import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

let activeLenis: Lenis | null = null;

export function getLenisInstance(): Lenis | null {
  return activeLenis;
}

export function setLenisInstance(instance: Lenis | null) {
  activeLenis = instance;
}

/**
 * Smoothly scroll to a selector or vertical offset, honoring active Lenis instance,
 * native smooth scrolling on touch/mobile, and reduced-motion accessibility.
 */
export function scrollToTarget(target: string | number) {
  if (typeof window === 'undefined') return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  if (activeLenis && !reduced) {
    if (typeof target === 'number') {
      activeLenis.scrollTo(target, { duration: 0.95 });
    } else {
      const el = document.querySelector(target) as HTMLElement | null;
      if (el) {
        activeLenis.scrollTo(el, { duration: 1.0 });
      }
    }
    return;
  }

  if (typeof target === 'number') {
    window.scrollTo({
      top: target,
      behavior: reduced ? 'auto' : 'smooth',
    });
    return;
  }

  if (target === '#top') {
    window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
    return;
  }

  const el = document.querySelector(target);
  if (el) {
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  }
}
