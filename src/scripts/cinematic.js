// Cinematic scroll: staggered reveals, sticky-header state, soft parallax.
// No dependencies. Animates only transform / opacity (+ a short one-off blur on reveal).

const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- Staggered reveal ---------- */
export function initReveal(root = document) {
  root.querySelectorAll('[data-reveal-stagger]').forEach((group) => {
    [...group.children].forEach((child, i) => {
      if (!child.hasAttribute('data-reveal')) child.setAttribute('data-reveal', '');
      child.style.setProperty('--i', String(i));
    });
  });

  const targets = root.querySelectorAll('[data-reveal]:not(.is-visible)');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  targets.forEach((el) => revealObserver.observe(el));
}

const revealObserver =
  'IntersectionObserver' in window
    ? new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              revealObserver.unobserve(entry.target);
            }
          }
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
      )
    : null;

/* ---------- Header: translucent + blur after scrolling ---------- */
function initHeader() {
  const header = document.querySelector('[data-header]');
  if (!header) return;
  let ticking = false;
  const update = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 40);
    ticking = false;
  };
  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(update);
      }
    },
    { passive: true },
  );
  update();
}

/* ---------- Soft parallax on full-bleed visual pauses ---------- */
function initParallax() {
  if (reduceMotion) return;
  const sections = [...document.querySelectorAll('[data-parallax]')];
  if (!sections.length) return;

  const active = new Set();
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => (e.isIntersecting ? active.add(e.target) : active.delete(e.target)));
    schedule();
  });
  sections.forEach((s) => io.observe(s));

  let ticking = false;
  function schedule() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(render);
    }
  }
  function render() {
    ticking = false;
    const vh = window.innerHeight;
    const strength = window.innerWidth < 640 ? 0.06 : 0.12;
    active.forEach((section) => {
      const media = section.querySelector('.parallax__media');
      if (!media) return;
      const rect = section.getBoundingClientRect();
      // progress: -1 (entering from bottom) … 1 (leaving at top)
      const progress = (rect.top + rect.height / 2 - vh / 2) / (vh / 2 + rect.height / 2);
      const y = progress * rect.height * strength;
      media.style.transform = `translate3d(0, ${y.toFixed(1)}px, 0)`;
    });
  }
  window.addEventListener('scroll', schedule, { passive: true });
  window.addEventListener('resize', schedule, { passive: true });
}

initReveal();
initHeader();
initParallax();
