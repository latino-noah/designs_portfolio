import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../lib/motion';
import { about, projects } from '../data/content';
import { preloadImage, SIZES } from '../lib/img';
import './Loader.css';

// Preloaded with the same srcset/sizes as their <img>, so phones fetch the small file only once.
const PRELOAD = [
  [about.portrait, SIZES.aboutPortrait],
  ...projects.slice(0, 3).map((p) => [p.image, SIZES.project]),
];

const TEXT = 'PORTFOLIO';
const WAND = TEXT.lastIndexOf('I');

// Easings
const FALL = 'cubic-bezier(.55, 0, 1, .45)'; // zwaartekracht: versnellen
const RISE = 'cubic-bezier(0, .55, .45, 1)'; // omhoog: afremmen
const SMOOTH = 'cubic-bezier(.22, 1, .36, 1)'; // expo-out
const SWING = 'cubic-bezier(.45, 0, .2, 1)';

const wait = (ms) => new Promise((r) => setTimeout(r, ms));

/* Stuiterende stip: keyframes op basis van echte valtijden (t ∝ √h) */
function bounceKeyframes(drop) {
  const heights = [drop, drop * 0.3, drop * 0.1, drop * 0.03];
  const unit = 720 / Math.sqrt(drop);
  const frames = [];
  const contacts = [];
  let t = 0;

  frames.push({ t: 0, y: -drop, sx: 0.85, sy: 1.2, easing: FALL });
  heights.forEach((h, i) => {
    t += Math.sqrt(h) * unit;
    const squash = Math.max(0.08, 0.5 - i * 0.14);
    contacts.push({ t, strength: 1 - i * 0.28 });
    frames.push({ t, y: 0, sx: 1 + squash, sy: 1 - squash * 0.9, easing: 'ease-out' });
    t += 60;
    frames.push({ t, y: 0, sx: 1, sy: 1, easing: RISE });
    const next = heights[i + 1];
    if (next) {
      t += Math.sqrt(next) * unit;
      frames.push({ t, y: -next, sx: 0.95, sy: 1.06, easing: FALL });
    }
  });
  t += 120;
  frames.push({ t, y: 0, sx: 1, sy: 1 });

  const total = t;
  return {
    total,
    contacts,
    keyframes: frames.map((f) => ({
      transform: `translate3d(0, ${f.y}px, 0) scale(${f.sx}, ${f.sy})`,
      offset: f.t / total,
      easing: f.easing || 'linear',
    })),
  };
}

/**
 * Toverstaf-intro: a dot bounces in, the stem of the I drops onto it, then swings like a wand
 * and the other letters of PORTFOLIO fly out of its tip. Waits for real assets (images + fonts),
 * then wipes upward to reveal the hero. Calls onDone as the wipe starts so the hero intro overlaps it.
 */
export default function Loader({ onDone }) {
  const root = useRef(null);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const el = root.current;
    const hero = el.querySelector('.loader__stage');
    const word = el.querySelector('.loader__word');
    const dot = el.querySelector('.loader__dot');
    const glow = el.querySelector('.loader__glow');
    const subtitle = el.querySelector('.loader__subtitle');
    const els = [...word.children];
    const wand = els[WAND];
    const reduced = prefersReducedMotion();

    let alive = true;
    const timers = [];
    const later = (fn, ms) => timers.push(setTimeout(() => alive && fn(), ms));

    const assets = Promise.race([
      Promise.allSettled([...PRELOAD.map(([src, sizes]) => preloadImage(src, sizes)), document.fonts?.ready]),
      wait(7000),
    ]);

    function flash(strength = 1, dur = 900) {
      glow.animate(
        [
          { opacity: Math.max(+getComputedStyle(glow).opacity, 0.15), transform: 'translate(-50%,-50%) scale(.85)' },
          { opacity: Math.min(1, 0.55 + 0.45 * strength), transform: `translate(-50%,-50%) scale(${1 + 0.15 * strength})`, offset: 0.12 },
          { opacity: 0.18, transform: 'translate(-50%,-50%) scale(1)' },
        ],
        { duration: dur, easing: 'ease-out', fill: 'forwards' }
      );
    }

    async function play() {
      if (reduced) {
        els.forEach((e) => (e.style.opacity = 1));
        subtitle.style.opacity = 1;
        return;
      }

      if (document.fonts?.ready) await document.fonts.ready;
      if (!alive) return;

      /* ---------- Metingen ---------- */
      const H = hero.getBoundingClientRect();
      const fs = parseFloat(getComputedStyle(word).fontSize);
      const wr = wand.getBoundingClientRect();
      const baseY = wand.querySelector('.loader__baseline').getBoundingClientRect().top - H.top;
      const cx = wr.left + wr.width / 2 - H.left;

      const dotSize = fs * 0.17;
      const gap = fs * 0.07;
      const dotCY = baseY + gap + dotSize / 2;

      dot.style.width = dot.style.height = dotSize + 'px';
      dot.style.left = cx - dotSize / 2 + 'px';
      dot.style.top = dotCY - dotSize / 2 + 'px';
      dot.style.transformOrigin = '50% 100%';

      glow.style.left = cx + 'px';
      glow.style.top = baseY - fs * 0.2 + 'px';

      const stemTop = wr.top - H.top + fs * 0.12;
      const stemLen = baseY - stemTop;
      wand.style.transformOrigin = `50% ${baseY - (wr.top - H.top)}px`;

      /* ---------- 1. De stip valt en stuitert ---------- */
      const b = bounceKeyframes(dotCY + dotSize);
      dot.style.opacity = 1;
      const dotAnim = dot.animate(b.keyframes, { duration: b.total, fill: 'forwards' });
      b.contacts.forEach((c) => later(() => flash(c.strength, 1000), c.t));
      await dotAnim.finished;
      if (!alive) return;
      await wait(250);

      /* ---------- 2. De streep valt op de stip -> "!" ---------- */
      wand.style.opacity = 1;
      const stemDrop = wr.bottom - H.top + 40;
      const stemFall = wand.animate(
        [
          { transform: `translate3d(0, ${-stemDrop}px, 0) scale(.92, 1.12)`, easing: FALL },
          { transform: 'translate3d(0, 0, 0) scale(1.12, .86)', offset: 0.62, easing: RISE },
          { transform: `translate3d(0, ${-fs * 0.06}px, 0) scale(.97, 1.04)`, offset: 0.8, easing: FALL },
          { transform: 'translate3d(0, 0, 0) scale(1.02, .98)', offset: 0.92, easing: 'ease-out' },
          { transform: 'translate3d(0, 0, 0) scale(1, 1)' },
        ],
        { duration: 900 }
      );

      later(() => {
        flash(1.2, 1100);
        dot.animate(
          [
            { transform: 'translate3d(0,0,0) scale(1, 1)' },
            { transform: 'translate3d(0,0,0) scale(1.35, .62)', offset: 0.25 },
            { transform: 'translate3d(0,0,0) scale(.94, 1.06)', offset: 0.6 },
            { transform: 'translate3d(0,0,0) scale(1, 1)' },
          ],
          { duration: 420, easing: 'ease-out', composite: 'replace' }
        );
      }, 900 * 0.62);

      await stemFall.finished;
      if (!alive) return;
      await wait(380);

      /* ---------- 3. Toverstaf-zwiep: letters vliegen uit de punt ---------- */
      const LEFT_ANGLE = -62;
      const RIGHT_ANGLE = 42;
      const T_LEFT = 560;
      const T_RIGHT = 520;
      const T_SETTLE = 750;
      const T_ALL = T_LEFT + T_RIGHT + T_SETTLE;

      wand.animate(
        [
          { transform: 'rotate(0deg)', easing: SWING },
          { transform: `rotate(${LEFT_ANGLE}deg)`, offset: T_LEFT / T_ALL, easing: SWING },
          { transform: `rotate(${RIGHT_ANGLE}deg)`, offset: (T_LEFT + T_RIGHT) / T_ALL, easing: 'cubic-bezier(.3,0,.3,1)' },
          { transform: 'rotate(-9deg)', offset: 0.85, easing: 'ease-in-out' },
          { transform: 'rotate(3deg)', offset: 0.94, easing: 'ease-in-out' },
          { transform: 'rotate(0deg)' },
        ],
        { duration: T_ALL }
      );

      const tip = (angleDeg) => {
        const a = (angleDeg * Math.PI) / 180;
        return { x: cx + stemLen * Math.sin(a), y: baseY - stemLen * Math.cos(a) };
      };

      const letters = els
        .map((node, i) => ({ node, i }))
        .filter((o) => o.i !== WAND)
        .map((o) => {
          const r = o.node.getBoundingClientRect();
          const x = r.left + r.width / 2 - H.left;
          const y = r.top + r.height / 2 - H.top;
          return { ...o, x, y, dist: Math.abs(x - cx), dir: Math.sign(x - cx) };
        });

      const left = letters.filter((l) => l.dir < 0).sort((a, z) => a.dist - z.dist);
      const right = letters.filter((l) => l.dir > 0).sort((a, z) => a.dist - z.dist);

      const schedule = [];
      left.forEach((l, n) => {
        const p = left.length > 1 ? n / (left.length - 1) : 1;
        schedule.push({ ...l, at: 140 + p * (T_LEFT - 180), angle: LEFT_ANGLE * (0.45 + 0.55 * p) });
      });
      right.forEach((l, n) => {
        const p = right.length > 1 ? n / (right.length - 1) : 1;
        schedule.push({ ...l, at: T_LEFT + 220 + p * 200, angle: RIGHT_ANGLE * (0.6 + 0.4 * p) });
      });

      const flights = schedule.map(
        (l) =>
          new Promise((res) => {
            timers.push(
              setTimeout(() => {
                if (!alive) return res();
                const t = tip(l.angle);
                const dx = t.x - l.x;
                const dy = t.y - l.y;
                const arc = fs * 0.55 + l.dist * 0.18;
                const spin = l.dir * -(160 + Math.random() * 80);
                const flipY = l.dir * -100;
                const flipX = 40 + Math.random() * 40;

                l.node
                  .animate(
                    [
                      { transform: `perspective(900px) translate3d(${dx}px, ${dy}px, 0) rotate(${spin}deg) rotateY(${flipY}deg) rotateX(${flipX}deg) scale(.25)`, opacity: 0 },
                      { opacity: 1, offset: 0.1 },
                      { transform: `perspective(900px) translate3d(${dx * 0.38}px, ${dy * 0.38 - arc}px, 0) rotate(${spin * 0.25}deg) rotateY(${flipY * 0.3}deg) rotateX(${flipX * 0.3}deg) scale(1.06)`, offset: 0.58 },
                      { transform: 'perspective(900px) translate3d(0, 4px, 0) rotate(0deg) rotateY(0deg) rotateX(0deg) scale(1.02, .97)', offset: 0.86 },
                      { transform: 'perspective(900px) translate3d(0, 0, 0) rotate(0deg) rotateY(0deg) rotateX(0deg) scale(1, 1)', opacity: 1 },
                    ],
                    { duration: 1050 + l.dist * 0.35, easing: 'cubic-bezier(.25, .8, .3, 1)', fill: 'both' }
                  )
                  .finished.then(res, res);
              }, l.at)
            );
          })
      );

      await Promise.all(flights);
      if (!alive) return;

      /* ---------- 4. Stip verdwijnt in de I, subtitel ---------- */
      dot.getAnimations().forEach((a) => a.cancel());
      await dot.animate(
        [
          { transform: 'translate3d(0,0,0) scale(1,1)', opacity: 1 },
          { transform: `translate3d(0, ${-gap * 0.8}px, 0) scale(.75, 1.1)`, opacity: 1, offset: 0.45 },
          { transform: `translate3d(0, ${-(gap + dotSize * 0.6)}px, 0) scale(.2)`, opacity: 0 },
        ],
        { duration: 520, easing: SMOOTH, fill: 'forwards' }
      ).finished;
      if (!alive) return;

      glow.animate([{ opacity: getComputedStyle(glow).opacity }, { opacity: 0.1 }], { duration: 1200, easing: 'ease-out', fill: 'forwards' });
      await subtitle.animate(
        [
          { opacity: 0, transform: 'translate3d(0, 14px, 0)' },
          { opacity: 1, transform: 'translate3d(0, 0, 0)' },
        ],
        { duration: 900, easing: SMOOTH, fill: 'forwards' }
      ).finished;
      await wait(500);
    }

    function exit() {
      if (!alive) return;
      if (reduced) {
        onDone();
        gsap.to(el, { autoAlpha: 0, duration: 0.3, onComplete: () => setGone(true) });
        return;
      }
      gsap
        .timeline({ onComplete: () => setGone(true) })
        .to('.loader__lockup', { yPercent: -18, opacity: 0, duration: 0.8, ease: 'expo.in' })
        .to(glow, { opacity: 0, duration: 0.5 }, '<')
        .add(onDone, '-=0.15')
        .to(el, { clipPath: 'inset(0% 0% 100% 0%)', duration: 1.25, ease: 'expo.inOut' }, '<');
    }

    Promise.all([play().catch(() => {}), assets]).then(exit);

    return () => {
      alive = false;
      timers.forEach(clearTimeout);
      el.getAnimations({ subtree: true }).forEach((a) => a.cancel());
    };
  }, [onDone]);

  if (gone) return null;

  return (
    <div ref={root} className="loader" role="status" aria-label="Loading portfolio">
      <div className="loader__stage">
        <div className="loader__glow" />
        <div className="loader__lockup">
          <div className="loader__word" aria-label="Portfolio">
            {[...TEXT].map((c, i) => (
              <span key={i} className="loader__ch" aria-hidden="true">
                {c}
                {i === WAND && <span className="loader__baseline" />}
              </span>
            ))}
          </div>
          <p className="loader__subtitle">Noah Julian — Software Developer</p>
        </div>
        <div className="loader__dot" />
      </div>
    </div>
  );
}
