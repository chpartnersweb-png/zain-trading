import { gsap } from 'gsap';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

const menu = document.querySelector<HTMLDetailsElement>('[data-menu]');
const menuSummary = menu?.querySelector('summary');
const closeMenu = () => { if (menu) menu.open = false; };
menu?.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
menu?.addEventListener('toggle', () => menuSummary?.setAttribute('aria-expanded', String(menu.open)));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu?.open) { closeMenu(); menuSummary?.focus(); }
});
document.addEventListener('click', event => {
  if (event.target instanceof Node && menu?.open && !menu.contains(event.target)) closeMenu();
});

const media = gsap.matchMedia();
media.add('(min-width: 1101px)', () => { closeMenu(); });
media.add('(prefers-reduced-motion: no-preference)', () => {
  const hero = gsap.fromTo('[data-hero]', { y: 18, opacity: 0.35 }, {
    y: 0, opacity: 1, duration: 0.85, stagger: 0.09, ease: 'power2.out', clearProps: 'transform,opacity',
  });
  const animations: gsap.core.Tween[] = [hero];
  // Content remains visible without JavaScript. Animate only as it enters view.
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      observer.unobserve(entry.target);
      animations.push(gsap.fromTo(entry.target, { y: 24, opacity: 0.45 }, {
        y: 0, opacity: 1, duration: 0.75, ease: 'power2.out', clearProps: 'transform,opacity',
      }));
    });
  }, { threshold: 0.08 });
  document.querySelectorAll('[data-reveal]').forEach(element => observer.observe(element));
  return () => { observer.disconnect(); animations.forEach(animation => animation.revert()); };
});
// Native touch/keyboard scrolling; smooth wheel scrolling on desktop only.
media.add('(min-width: 801px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)', () => {
  const header = document.querySelector<HTMLElement>('[data-header]');
  const lenis = new Lenis({ autoRaf: true, smoothWheel: true, syncTouch: false, lerp: 0.1, anchors: { offset: -((header?.offsetHeight ?? 128) + 24) } });
  return () => lenis.destroy();
});
