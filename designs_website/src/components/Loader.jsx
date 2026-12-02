import { useLayoutEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { RIDGES, RIDGE_VIEWBOX, RIDGE_ASPECT } from '../lib/heroRidges';
import { person } from '../data/content';
import { useLocalTime } from './ui';
import './Loader.css';

const SUMMIT = 3798; // metres shown when loading completes
const MIN_TIME = 1.4; // s, also on a warm cache
const MAX_WAIT = 6000; // ms, then we finish regardless
const LERP = 0.08;
const WEIGHTS = { fonts: 0.35, media: 0.35, load: 0.3 };

/**
 * Real loading progress (0–1): fonts, hero media decoded, window load.
 * Sources that don't exist (e.g. no media in the hero) drop out and the rest are re-weighted.
 */
function trackProgress(onChange) {
  const media = [...document.querySelectorAll('#top img, #top video')];
  const parts = [];
  const add = (weight, promise) => {
    const part = { weight, done: false };
    parts.push(part);
    Promise.resolve(promise)
      .catch(() => {})
      .finally(() => {
        part.done = true;
        onChange(parts.reduce((s, p) => s + (p.done ? p.weight : 0), 0) / parts.reduce((s, p) => s + p.weight, 0));
      });
  };

  add(WEIGHTS.fonts, document.fonts?.ready);
  media.forEach((el) =>
    add(
      WEIGHTS.media / media.length,
      el.tagName === 'IMG'
        ? el.decode()
        : el.readyState >= 2 || new Promise((res) => el.addEventListener('loadeddata', res, { once: true }))
    )
  );
  add(WEIGHTS.load, document.readyState === 'complete' || new Promise((res) => window.addEventListener('load', res, { once: true })));
}

/**
 * The loader is the hero's own skyline: one cream line traces the crest of every hero ridge
 * (back → front) as the page loads. When done the backdrop fades, the real mountains appear
 * exactly under the line, and the line fades into them. Calls onDone as the backdrop starts to fade.
 */
export default function Loader({ onDone }) {
  const root = useRef(null);
  const [gone, setGone] = useState(false);
  const time = useLocalTime(person.timezone);

  useLayoutEffect(() => {
    const el = root.current;
    const reduced = prefersReducedMotion();
    const alt = el.querySelector('.loader__alt-num');
    const layers = RIDGES.map((r) => {
      const svg = el.querySelector(`[data-loader-ridge="${r.id}"]`);
      const path = svg.querySelector('path');
      const length = path.getTotalLength();
      path.style.strokeDasharray = `${length} ${length}`;
      path.style.strokeDashoffset = String(length);
      return { svg, path, length, target: () => document.querySelector(`[data-ridge="${r.id}"]`) };
    });
    const total = layers.reduce((s, l) => s + l.length, 0);

    // Lay every line exactly over its hero ridge (same box, same viewBox, same aspect rule).
    const sync = () => {
      layers.forEach((l) => {
        const t = l.target();
        if (!t) return;
        const r = t.getBoundingClientRect();
        Object.assign(l.svg.style, { left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
      });
    };
    sync();

    const draw = (p) => {
      let drawn = p * total;
      layers.forEach((l) => {
        const part = Math.min(l.length, Math.max(0, drawn));
        l.path.style.strokeDashoffset = String(l.length - part);
        drawn -= l.length;
      });
      alt.textContent = String(Math.round(p * SUMMIT)).padStart(4, '0');
    };

    const state = { real: 0, shown: 0 };
    trackProgress((v) => (state.real = Math.max(state.real, v)));
    const safety = setTimeout(() => (state.real = 1), MAX_WAIT);
    const start = performance.now();
    let exiting = false;

    const exit = () => {
      if (reduced) {
        onDone();
        gsap.to(el, { autoAlpha: 0, duration: 0.4, onComplete: () => setGone(true) });
        return;
      }
      gsap
        .timeline({ delay: 0.15, onComplete: () => setGone(true) })
        .add(onDone)
        .to('.loader__bg, .loader__coords', { autoAlpha: 0, duration: 0.9, ease: 'power2.inOut' })
        .to('.loader__status', { autoAlpha: 0, duration: 0.6, ease: 'power1.inOut' }, 0.2)
        .to('.loader__lines', { autoAlpha: 0, duration: 1, ease: 'power2.inOut' }, 0.6);
    };

    const tick = () => {
      sync();
      if (exiting) return;
      const elapsed = (performance.now() - start) / 1000;
      const goal = Math.min(state.real, reduced ? 1 : elapsed / MIN_TIME);
      state.shown = reduced ? goal : state.shown + (goal - state.shown) * LERP;
      if (goal - state.shown < 0.0015) state.shown = goal;
      draw(state.shown);
      if (state.shown >= 1) {
        exiting = true;
        exit();
      }
    };
    gsap.ticker.add(tick);
    window.addEventListener('resize', sync);

    return () => {
      gsap.ticker.remove(tick);
      window.removeEventListener('resize', sync);
      clearTimeout(safety);
    };
  }, [onDone]);

  if (gone) return null;

  return (
    <div ref={root} className="loader" role="status" aria-label="Loading portfolio">
      <div className="loader__bg" />

      <div className="loader__lines" aria-hidden="true">
        {RIDGES.map((r) => (
          <svg key={r.id} data-loader-ridge={r.id} viewBox={RIDGE_VIEWBOX} preserveAspectRatio={RIDGE_ASPECT}>
            <path d={r.crest} />
          </svg>
        ))}
      </div>

      {/* Mirrors the nav bar grid so the ALT reading lands exactly on the real topbar's meter. */}
      <div className="loader__bar" aria-hidden="true">
        <p className="loader__coords">{person.coords}</p>
        <div className="loader__status mono">
          <span className="loader__status-ghost">
            {person.city} {time}
          </span>
          <span>
            Alt <b className="loader__alt-num">0000</b> m
          </span>
        </div>
      </div>
    </div>
  );
}
