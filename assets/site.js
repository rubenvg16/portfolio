// The page's motion: smooth scroll (Lenis), the intro, the floating header, the full-screen menu, the scroll
// reveals, the pointer follower, magnetic buttons, light parallax and the stacked project cards.
// A classic script (not a module) so it also runs from file://. Under reduced motion only the menu works.
(() => {
  const root = document.documentElement;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
  const motion = !reduced && root.classList.contains('rv');
  root.classList.add('rv-ready');

  /* ------------------------------------------------------------ smooth scroll */
  let lenis = null;
  if (motion && window.Lenis) {
    lenis = new window.Lenis({ lerp: 0.09, wheelMultiplier: 1, smoothWheel: true });
    const raf = t => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  const scrollToTarget = target => {
    if (lenis) lenis.scrollTo(target, { offset: 0, duration: 1.4 });
    else target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
  };

  /* ------------------------------------------------------------ header and menu */
  const nav = document.querySelector('header.nav');
  const btn = document.querySelector('.menu-btn');
  const menu = document.getElementById('menu');
  let menuOpen = false;

  if (btn && menu) {
    const label = btn.querySelector('.menu-btn__label');
    const focusables = () => [btn, ...menu.querySelectorAll('a[href]')];
    let closeTimer;
    const setOpen = open => {
      menuOpen = open;
      clearTimeout(closeTimer);
      btn.setAttribute('aria-expanded', String(open));
      label.textContent = open ? 'Cerrar' : 'Menú';
      nav.classList.toggle('menu-open', open);
      document.body.classList.toggle('menu-locked', open);
      for (const el of document.querySelectorAll('body > main, body > footer')) el.inert = open;
      if (open) {
        lenis?.stop();
        menu.hidden = false;
        requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.add('is-open')));
      } else {
        lenis?.start();
        menu.classList.remove('is-open');
        closeTimer = setTimeout(() => { menu.hidden = true; }, reduced ? 0 : 760);
      }
    };
    btn.addEventListener('click', () => setOpen(!menuOpen));
    menu.addEventListener('click', e => {
      const a = e.target.closest('a[href]');
      if (!a) return;
      const id = a.getAttribute('href');
      setOpen(false);
      if (id.startsWith('#')) {
        const target = document.querySelector(id);
        if (target) { e.preventDefault(); setTimeout(() => scrollToTarget(target), reduced ? 0 : 280); }
      }
    });
    document.addEventListener('keydown', e => {
      if (!menuOpen) return;
      if (e.key === 'Escape') { setOpen(false); btn.focus(); return; }
      if (e.key === 'Tab') {
        const f = focusables(); const first = f[0]; const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  // in-page links outside the menu glide too
  if (lenis) {
    document.addEventListener('click', e => {
      const a = e.target.closest('a[href^="#"]');
      if (!a || a.closest('#menu') || a.classList.contains('skip-link')) return;
      const target = document.querySelector(a.getAttribute('href'));
      if (target) { e.preventDefault(); scrollToTarget(target); }
    });
  }

  /* ------------------------------------------------------------ the hero's entrance */
  // No loading screen: the hero plays its own entrance as soon as its fonts and pictures are ready,
  // so the reveal never uncovers an empty frame or a font swap. It never waits longer than 900ms.
  const hero = document.querySelector('.hero--brand');
  let heroStarted = false;
  const startHero = () => {
    if (heroStarted) return;
    heroStarted = true;
    hero?.classList.add('is-in');
    hero?.querySelectorAll('[data-split], [data-rv]').forEach(el => el.classList.add('is-in'));
  };
  const heroReady = [
    document.fonts?.ready,
    ...[...(hero?.querySelectorAll('img') ?? [])].map(img => img.decode?.().catch(() => {}))
  ];
  Promise.race([
    Promise.all(heroReady),
    new Promise(resolve => setTimeout(resolve, 900))
  ]).then(() => requestAnimationFrame(() => requestAnimationFrame(startHero)));

  /* ------------------------------------------------------------ split headings into words */
  const splitWords = el => {
    let i = 0;
    const walk = node => {
      for (const child of [...node.childNodes]) {
        if (child.nodeType === 3) {
          const parts = child.textContent.split(/(\s+)/);
          const frag = document.createDocumentFragment();
          for (const part of parts) {
            if (!part) continue;
            if (/^\s+$/.test(part)) { frag.append(document.createTextNode(part)); continue; }
            const w = document.createElement('span'); w.className = 'split-w';
            const inner = document.createElement('span'); inner.textContent = part; inner.style.setProperty('--i', i++);
            w.append(inner); frag.append(w);
          }
          child.replaceWith(frag);
        } else if (child.nodeType === 1) walk(child);
      }
    };
    walk(el);
  };
  if (motion) document.querySelectorAll('[data-split]').forEach(splitWords);

  /* ------------------------------------------------------------ reveals */
  document.querySelectorAll('[data-rv-stagger]').forEach(list => [...list.children].forEach((c, i) => c.style.setProperty('--i', i)));
  document.querySelectorAll('.pcard__media > .pcard__shot:first-child, .pcard__shot--sm').forEach(el => el.setAttribute('data-rv-img', ''));
  document.querySelectorAll('.pcard__shot--sm').forEach(el => el.style.setProperty('--d', '250ms'));
  if (motion && 'IntersectionObserver' in window) {
    const io = new IntersectionObserver(entries => {
      for (const en of entries) if (en.isIntersecting) {
        const t = en.target;
        (t.matches('[data-rv-host]') ? [t, ...t.querySelectorAll('[data-rv-img]')] : [t]).forEach(el => el.classList.add('is-in'));
        io.unobserve(t);
      }
    }, { rootMargin: '0px 0px -12% 0px', threshold: 0.01 });
    document.querySelectorAll('.pcard__media').forEach(el => el.setAttribute('data-rv-host', ''));
    document.querySelectorAll('[data-split], [data-rv], [data-rv-stagger], [data-rv-host]').forEach(el => { if (!hero?.contains(el)) io.observe(el); });
  } else {
    document.querySelectorAll('[data-split], [data-rv], [data-rv-stagger], [data-rv-img], [data-rv-host]').forEach(el => el.classList.add('is-in'));
  }

  /* ------------------------------------------------------------ the scroll loop: header, progress, parallax, cards */
  const bar = document.querySelector('.progress');
  const speeds = [...document.querySelectorAll('[data-speed]')];
  const cards = [...document.querySelectorAll('.pcard')];
  let lastY = window.scrollY;
  const onScroll = () => {
    const y = window.scrollY, vh = innerHeight;
    const max = document.documentElement.scrollHeight - vh;
    bar?.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    if (nav) {
      nav.classList.toggle('is-floating', y > 40);
      if (!menuOpen) {
        if (y > lastY + 2 && y > vh * 0.6) nav.classList.add('is-hidden');
        else if (y < lastY - 2) nav.classList.remove('is-hidden');
      }
    }
    lastY = y;
    if (!motion) return;
    for (const el of speeds) {
      const r = el.getBoundingClientRect();
      const mid = r.top + r.height / 2 - vh / 2;
      el.style.translate = `0 ${(mid * parseFloat(el.dataset.speed)).toFixed(1)}px`;
    }
    if (innerWidth >= 1024) {
      cards.forEach((card, i) => {
        const next = cards[i + 1];
        if (!next) return;
        const top = next.getBoundingClientRect().top;
        const stick = parseFloat(getComputedStyle(card).top) || 0;
        const p = Math.min(1, Math.max(0, 1 - (top - stick) / (vh - stick)));
        card.style.setProperty('--ps', (1 - p * 0.07).toFixed(4));
        card.style.setProperty('--pb', (1 - p * 0.45).toFixed(3));
      });
    }
    // the hero logo drifts down slower than the page as the hero leaves
    if (hero) {
      const logo = hero.querySelector('.hero__logo img');
      if (logo && y < vh * 1.2) logo.style.translate = `0 ${(y * 0.25).toFixed(1)}px`;
    }
  };
  if (lenis) lenis.on('scroll', onScroll); else addEventListener('scroll', onScroll, { passive: true });
  addEventListener('resize', onScroll);
  onScroll();

  /* ------------------------------------------------------------ pointer: follower, magnetic buttons, hero depth */
  if (!fine || !motion) return;
  root.classList.add('has-cursor');
  const cur = document.querySelector('.cursor');
  const curLabel = cur?.querySelector('.cursor__label');
  let mx = -100, my = -100, cx = -100, cy = -100;
  addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; }, { passive: true });
  document.addEventListener('pointerleave', () => cur?.classList.add('is-hidden'));
  document.addEventListener('pointerenter', () => cur?.classList.remove('is-hidden'));
  document.addEventListener('pointerover', e => {
    if (!cur) return;
    const view = e.target.closest('[data-bubble]');
    const link = e.target.closest('a, button, [role="button"]');
    cur.classList.toggle('is-view', !!view);
    cur.classList.toggle('is-link', !view && !!link);
    if (view && curLabel) curLabel.textContent = view.dataset.bubble;
  });

  const stageItems = hero ? [...hero.querySelectorAll('[data-depth]')] : [];
  const loop = () => {
    cx += (mx - cx) * 0.18; cy += (my - cy) * 0.18;
    cur?.style.setProperty('--cx', cx.toFixed(1) + 'px');
    cur?.style.setProperty('--cy', cy.toFixed(1) + 'px');
    if (stageItems.length && window.scrollY < innerHeight && mx > 0) {
      const dx = mx / innerWidth - 0.5, dy = my / innerHeight - 0.5;
      for (const el of stageItems) {
        const d = parseFloat(el.dataset.depth);
        el.style.translate = `${(dx * d).toFixed(2)}px ${(dy * d).toFixed(2)}px`;
      }
    }
    requestAnimationFrame(loop);
  };
  requestAnimationFrame(loop);

  document.querySelectorAll('[data-magnetic]').forEach(el => {
    el.addEventListener('pointermove', e => {
      const r = el.getBoundingClientRect();
      const x = (e.clientX - r.left - r.width / 2) * 0.25, y = (e.clientY - r.top - r.height / 2) * 0.35;
      el.classList.add('is-pulled');
      el.style.translate = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
    });
    el.addEventListener('pointerleave', () => { el.classList.remove('is-pulled'); el.style.translate = ''; });
  });
})();

/* the address is copied, never handed to a mail app */
(() => {
  const status = document.getElementById('copy-status');
  const copy = async text => {
    try { await navigator.clipboard.writeText(text); return true; } catch { /* blocked or not https: the old way */ }
    const t = Object.assign(document.createElement('textarea'), { value: text, readOnly: true });
    t.style.cssText = 'position:fixed;top:0;opacity:0';
    document.body.append(t); t.select();
    const ok = document.execCommand('copy'); t.remove();
    return ok;
  };
  document.querySelectorAll('[data-copy]').forEach(b => {
    let timer;
    b.addEventListener('click', async () => {
      const ok = await copy(b.dataset.copy);
      b.focus({ preventScroll: true });
      status.textContent = '';
      requestAnimationFrame(() => { status.textContent = ok ? 'Correo copiado' : 'No se ha podido copiar. El correo es ' + b.dataset.copy; });
      if (!ok) return;
      b.classList.add('is-copied');
      clearTimeout(timer); timer = setTimeout(() => b.classList.remove('is-copied'), 2000);
    });
  });
})();
