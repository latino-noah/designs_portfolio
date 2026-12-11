import { useRef, useState } from 'react';
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion';
import { person } from '../data/content';
import './Loader.css';

/**
 * Intro "Between the letters".
 * NOAH sits exactly where the hero title sits. O and A part, a photo window opens between them
 * and cuts through sport shots; the window snaps shut, the full name lands, the ink splits open
 * on the horizon line and the hero takes over behind identical type (no visible swap).
 *
 * Plays once per browser session; App skips the component entirely after that.
 */

export const INTRO_KEY = 'nj-intro-seen';

const FRAMES = [
  ['intro-01', 'Freerunning'],
  ['intro-02', 'Bouldering'],
  ['intro-03', 'Football'],
  ['intro-04', 'Calisthenics'],
  ['intro-05', 'Cliff jumping'],
  ['intro-06', 'Calisthenics'],
  ['intro-07', 'Bouldering'],
  ['intro-08', 'Freerunning'],
  ['intro-09', 'Calisthenics'],
  ['intro-10', 'Calisthenics'],
].map(([file, label]) => ({ src: `/images/intro/${file}.webp`, label }));

// Seconds each frame stays: cuts speed up, then the last frame holds.
const HOLDS = [0.3, 0.2, 0.15, 0.12, 0.1, 0.1, 0.11, 0.14, 0.2, 0.55];
// Three soft flashes spread over ~1.5 s stays under WCAG's three-flashes-per-second limit.
const FLASHES = new Set([1, 5, 9]);

const pad = (n) => String(n).padStart(2, '0');
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
// Fetch and decode up front so no cut ever waits on a photo.
const preload = (src) => {
  const img = new Image();
  img.src = src;
  return img.decode().catch(() => {});
};

export function shouldPlayIntro() {
  try {
    return !sessionStorage.getItem(INTRO_KEY);
  } catch {
    return true;
  }
}

export default function Loader({ onDone }) {
  const root = useRef(null);
  const tl = useRef(null);
  const [gone, setGone] = useState(false);

  useGSAP(
    (_, contextSafe) => {
      const el = root.current;
      const q = gsap.utils.selector(el);
      let cancelled = false;
      let fitWindow = null; // keeps the photo window between O and A (set up in build)
      const stopFit = () => fitWindow && gsap.ticker.remove(fitWindow);
      document.documentElement.classList.add('is-intro');

      try {
        sessionStorage.setItem(INTRO_KEY, '1');
      } catch {
        /* private mode: the intro simply plays again next time */
      }

      const finish = () => {
        stopFit();
        document.documentElement.classList.remove('is-intro');
        window.scrollTo(0, 0); // in case someone dragged the scrollbar during the intro
        onDone();
        setGone(true);
      };

      const build = contextSafe(() => {
        if (cancelled) return;
        el.classList.add('is-ready');

        if (prefersReducedMotion()) {
          gsap.set(q('.loader__word'), { autoAlpha: 1 });
          tl.current = gsap.timeline({ onComplete: finish }).to(el, { autoAlpha: 0, duration: 0.4, delay: 0.7 });
          return;
        }

        /* ---------- Geometry ---------- */
        const letters = q('.loader__char');
        const left = letters.slice(0, 2);
        const right = letters.slice(2);
        const name = q('.loader__first')[0];
        const frame = q('.loader__frame')[0];
        const imgs = q('.loader__img');
        const julian = q('.loader__julian')[0];

        const vw = window.innerWidth;
        const fs = parseFloat(getComputedStyle(name).fontSize);
        const nameBox = name.getBoundingClientRect();
        const oBox = letters[1].getBoundingClientRect();
        const aBox = letters[2].getBoundingClientRect();
        const gapX = (oBox.right + aBox.left) / 2;
        const capY = oBox.top + oBox.height * 0.48;

        // Photo window, 4:5 like the photos: taller than the letters so the shots read on big screens,
        // never a sliver on phones, and never into the corner UI above.
        const topUi = parseFloat(getComputedStyle(el).getPropertyValue('--nav-h')) + 40;
        const h = Math.min(Math.max(fs * 1.35, Math.min(150, vw * 0.36) * 1.25), (capY - topUi) * 2);
        const w = h * 0.8;
        const air = w * 0.08;
        // Shrink the word while the window is open, so N and H keep clear of the screen edges.
        const margin = Math.max(20, vw * 0.06);
        const s = Math.min(1, (vw - margin * 2 - w - air * 2) / nameBox.width);
        const shiftL = (w / 2 + air) / s - (gapX - oBox.right);
        const shiftR = (w / 2 + air) / s - (aBox.left - gapX);

        gsap.set(name, { transformOrigin: `${gapX - nameBox.left}px 50%` });
        gsap.set(frame, { left: gapX - w / 2, top: capY - h / 2, width: w, height: h });

        // The window is cut from the letters themselves: every frame it spans exactly the space between
        // the inner edges of O and A (minus the breathing room), so it grows from nothing as they part and
        // shuts as they close. (Tweening clip-path strings misfires: the browser shortens
        // 'inset(0% 50% 0% 50%)' to 'inset(0% 50%)' and the left edge snaps open at once.)
        const frameL = gapX - w / 2;
        const frameR = gapX + w / 2;
        const look = { fade: 1 }; // eases the photo out while the letters close, so it is gone before they meet
        fitWindow = () => {
          const o = letters[1].getBoundingClientRect();
          const a = letters[2].getBoundingClientRect();
          const open = gsap.utils.clamp(0, 1, -gsap.getProperty(letters[1], 'x') / shiftL);
          const gap = air * gsap.getProperty(name, 'scale') * open;
          let l = Math.max(frameL, o.right + gap);
          let r = Math.min(frameR, a.left - gap);
          if (r <= l) l = r = gsap.utils.clamp(frameL, frameR, (o.right + a.left) / 2);
          frame.style.clipPath = `inset(0px ${frameR - r}px 0px ${l - frameL}px)`;
          // A closed window would still paint an anti-aliased hairline: hide it outright, and let the photo
          // fade in over its first pixels of width (and out over its last), so it rises from nothing.
          const openPx = r - l;
          frame.style.visibility = openPx < 0.5 ? 'hidden' : 'visible';
          frame.style.opacity = String(gsap.utils.clamp(0, 1, openPx / (w * 0.25)) * look.fade);
        };
        fitWindow();
        gsap.ticker.add(fitWindow);
        // All photos stay painted (so a cut never waits on decoding); the next cut simply stacks on top.
        gsap.set(imgs[0], { zIndex: 1 });
        gsap.set(q('.loader__caption'), { top: capY + h / 2 + 14, left: gapX - w / 2, width: w });

        /* ---------- Timeline ---------- */
        const t = gsap.timeline({ onComplete: finish });
        tl.current = t;

        t.from(letters, { yPercent: 16, autoAlpha: 0, filter: 'blur(14px)', duration: 1.1, stagger: 0.07, ease: 'expo.out' }, 0.05)
          .from(q('.loader__top, .loader__skip'), { autoAlpha: 0, duration: 0.8 }, 0.3)

          .addLabel('open', 0.8)
          .to(name, { scale: s, duration: 0.95, ease: 'expo.inOut' }, 'open')
          .to(left, { x: -shiftL, duration: 0.95, ease: 'expo.inOut' }, 'open')
          .to(right, { x: shiftR, duration: 0.95, ease: 'expo.inOut' }, 'open')
          .to(q('.loader__caption'), { autoAlpha: 1, duration: 0.4 }, 'open+=0.5');

        const count = q('.loader__count')[0];
        const label = q('.loader__label')[0];
        let at = t.labels.open + 0.3;
        FRAMES.forEach((f, i) => {
          t.set(imgs[i], { zIndex: i + 1 }, at)
            .fromTo(imgs[i], { scale: 1.16, xPercent: i % 2 ? 5 : -5 }, { scale: 1, xPercent: 0, duration: HOLDS[i] + 0.4, ease: 'expo.out' }, at)
            // Motion blur only on the cut itself, so every shot reads sharp while it is on screen.
            .fromTo(imgs[i], { filter: 'blur(6px)' }, { filter: 'blur(0px)', duration: Math.min(0.18, HOLDS[i]), ease: 'power2.out' }, at)
            .call(
              () => {
                count.textContent = `${pad(i + 1)} / ${pad(FRAMES.length)}`;
                label.textContent = f.label;
              },
              null,
              at
            );
          if (FLASHES.has(i)) t.fromTo(q('.loader__flash'), { opacity: 0.5 }, { opacity: 0, duration: 0.3, ease: 'power2.out' }, at);
          at += HOLDS[i];
        });

        t.addLabel('close', at)
          .to(q('.loader__caption'), { autoAlpha: 0, duration: 0.25 }, 'close')
          .to(look, { fade: 0, duration: 0.45, ease: 'power1.in' }, 'close+=0.08')
          .to(letters, { x: 0, duration: 0.6, ease: 'expo.in' }, 'close')
          .to(name, { scale: 1, duration: 0.6, ease: 'expo.in' }, 'close')

          .addLabel('name', 'close+=0.55')
          .fromTo(
            q('.loader__word'),
            { autoAlpha: 0, yPercent: 60, filter: 'blur(8px)' },
            { autoAlpha: 1, yPercent: 0, filter: 'blur(0px)', duration: 0.9, stagger: 0.09, ease: 'expo.out' },
            'name'
          )

          .addLabel('exit', 'name+=0.85')
          .to(q('.loader__top, .loader__skip'), { autoAlpha: 0, duration: 0.4 }, 'exit')
          .to(julian, { autoAlpha: 0, yPercent: -40, filter: 'blur(6px)', duration: 0.45, ease: 'power2.in' }, 'exit')
          .to(julian, { width: 0, marginRight: 0, duration: 0.7, ease: 'expo.inOut' }, 'exit+=0.35')
          .fromTo(q('.loader__seam'), { scaleX: 0 }, { scaleX: 1, duration: 0.55, ease: 'expo.inOut' }, 'exit')
          .to(q('.loader__panel--top'), { yPercent: -100, duration: 1.15, ease: 'expo.inOut' }, 'exit+=0.45')
          .to(q('.loader__panel--bottom'), { yPercent: 100, duration: 1.15, ease: 'expo.inOut' }, '<')
          .to(q('.loader__seam'), { autoAlpha: 0, duration: 0.25 }, '<');
      });

      // Escape or the button jumps straight to the reveal. Other scroll keys do nothing while the intro runs.
      const SCROLL_KEYS = [' ', 'ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End'];
      const skip = contextSafe((e) => {
        // (Space on the focused skip button must still press it.)
        if (e.type === 'keydown' && SCROLL_KEYS.includes(e.key) && e.target !== skipBtn) e.preventDefault();
        if (e.type === 'keydown' && e.key !== 'Escape') return;
        const t = tl.current;
        if (t?.labels.exit && t.time() < t.labels.exit) t.seek('exit');
      });
      const skipBtn = el.querySelector('.loader__skip');
      window.addEventListener('keydown', skip);
      skipBtn.addEventListener('click', skip);

      // Start once the type and photos are in, so NOAH never jumps a font. Never wait longer than 2.5 s.
      const fonts = document.fonts
        ? Promise.all([
            document.fonts.load('800 100px "Archivo Variable"'),
            document.fonts.load('italic 400 100px "Instrument Serif"'),
          ]).catch(() => {})
        : Promise.resolve();
      Promise.race([Promise.all([fonts, ...FRAMES.map((f) => preload(f.src))]), wait(2500)]).then(build);

      return () => {
        cancelled = true;
        stopFit();
        document.documentElement.classList.remove('is-intro');
        window.removeEventListener('keydown', skip);
        skipBtn.removeEventListener('click', skip);
      };
    },
    { scope: root }
  );

  if (gone) return null;

  return (
    <div ref={root} className="loader">
      <div className="loader__panel loader__panel--top" />
      <div className="loader__panel loader__panel--bottom" />
      <span className="loader__seam" aria-hidden="true" />

      <p className="loader__top mono" aria-hidden="true">
        <span>{person.coords}</span>
        <span>Portfolio ©{new Date().getFullYear()}</span>
      </p>

      {/* Mirrors .hero__name exactly, so the hand-off to the real title is invisible. */}
      <div className="loader__name" aria-hidden="true">
        <span className="loader__name-depth">
          <span className="loader__first">
            {person.firstName.split('').map((c, i) => (
              <span key={i} className="loader__char">
                {c}
              </span>
            ))}
          </span>
          <span className="loader__last serif">
            <span className="loader__word loader__julian">Julian</span>
            <span className="loader__word">{person.lastName}</span>
          </span>
        </span>
      </div>

      <div className="loader__frame" aria-hidden="true">
        {FRAMES.map((f) => (
          <img key={f.src} className="loader__img" src={f.src} alt="" decoding="async" />
        ))}
        <span className="loader__flash" />
      </div>

      <p className="loader__caption mono" aria-hidden="true">
        <span className="loader__count">01 / {pad(FRAMES.length)}</span>
        <span className="loader__label">{FRAMES[0].label}</span>
      </p>

      <button type="button" className="loader__skip mono">
        Skip intro
      </button>
    </div>
  );
}
