/* ==========================================================
   Portfolio behaviour. Plain JavaScript, no libraries.
   Sections: helpers, theme, header, scroll effects, drag,
   ripple, accordions, carousel, hero cards, copy email, decade badge
   ========================================================== */
(() => {
  const $  = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const root = document.documentElement;
  const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const behavior = reduceMotion ? 'auto' : 'smooth';

  /* ---------- Theme (light / dark) ---------- */
  const themeBtn = $('.theme-toggle');
  const themeMeta = $('meta[name="theme-color"]');
  const syncThemeUI = () => {
    const dark = root.getAttribute('data-theme') === 'dark';
    themeBtn.setAttribute('aria-label', dark ? 'Switch to light mode' : 'Switch to dark mode');
    themeBtn.setAttribute('aria-pressed', String(dark));
    if (themeMeta) themeMeta.content = dark ? '#0B1220' : '#3B97ED';
  };
  themeBtn.addEventListener('click', () => {
    const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    root.classList.add('theme-anim');
    root.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
    syncThemeUI();
    setTimeout(() => root.classList.remove('theme-anim'), 600);
  });
  syncThemeUI();

  /* ---------- Header: progress bar, mobile menu, sliding nav indicator ---------- */
  const header = $('.site-header');
  const bar = $('.progress');
  const onScroll = () => {
    const max = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    bar.style.transform = `scaleX(${Math.min(1, scrollY / max)})`;
  };
  addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  const menuBtn = $('.menu-btn');
  const closeMenu = () => {
    header.classList.remove('nav-open');
    menuBtn.setAttribute('aria-expanded', 'false');
  };
  menuBtn.addEventListener('click', () => {
    const open = header.classList.toggle('nav-open');
    menuBtn.setAttribute('aria-expanded', String(open));
  });
  document.addEventListener('click', e => { if (!header.contains(e.target)) closeMenu(); });
  addEventListener('keydown', e => { if (e.key === 'Escape') closeMenu(); });

  const nav = $('.nav');
  const ind = $('.nav-ind');
  const links = $$('.nav a');
  const activeLink = () => links.find(a => a.classList.contains('active'));
  const moveIndicator = a => {
    if (!a || getComputedStyle(ind).display === 'none') { ind.style.opacity = 0; return; }
    ind.style.left = a.offsetLeft + 'px';
    ind.style.width = a.offsetWidth + 'px';
    ind.style.opacity = 1;
  };
  links.forEach(a => {
    a.addEventListener('pointerenter', () => moveIndicator(a));
    a.addEventListener('focus', () => moveIndicator(a));
    a.addEventListener('click', closeMenu);
  });
  nav.addEventListener('pointerleave', () => moveIndicator(activeLink()));
  addEventListener('resize', () => moveIndicator(activeLink()));

  /* ---------- Scroll spy: marks the nav link for the section on screen ---------- */
  const spyMap = { intro: 'intro', projects: 'projects', experience: 'experience', skills: 'skills', design: 'skills', about: 'about', contact: 'about' };
  const spy = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (!e.isIntersecting) return;
      const key = spyMap[e.target.id];
      links.forEach(a => a.classList.toggle('active', a.dataset.link === key));
      moveIndicator(activeLink());
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  $$('main section[id]').forEach(s => spy.observe(s));

  /* ---------- Reveal on scroll ---------- */
  const reveal = new IntersectionObserver((entries, obs) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); obs.unobserve(e.target); }
    });
  }, { threshold: 0.15 });
  $$('.reveal').forEach(el => reveal.observe(el));

  /* ---------- Drag to scroll (mouse only; touch already scrolls) ---------- */
  $$('.drag').forEach(el => {
    let down = false, moved = false, startX = 0, startLeft = 0;
    el.addEventListener('pointerdown', e => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      if (e.target.closest('summary, button, details')) return;   // let accordions and buttons work normally
      down = true; moved = false; startX = e.clientX; startLeft = el.scrollLeft;
    });
    addEventListener('pointermove', e => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 6) { moved = true; el.classList.add('dragging'); }
      if (moved) el.scrollLeft = startLeft - dx;
    });
    addEventListener('pointerup', () => {
      if (!down) return;
      down = false; el.classList.remove('dragging');
    });
    // a drag must not count as a click on a card or link
    el.addEventListener('click', e => {
      if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; }
    }, true);
    el.addEventListener('dragstart', e => e.preventDefault());
  });

  /* ---------- Press ripple ---------- */
  $$('.hero-card, .contact-pill, .btn').forEach(el => {
    el.addEventListener('pointerdown', e => {
      const r = el.getBoundingClientRect();
      const size = Math.max(r.width, r.height) * 1.5;
      const s = document.createElement('span');
      s.className = 'ripple';
      s.style.cssText = `width:${size}px;height:${size}px;left:${e.clientX - r.left - size / 2}px;top:${e.clientY - r.top - size / 2}px`;
      el.appendChild(s);
      s.addEventListener('animationend', () => s.remove());
    });
  });

  /* ---------- Collapsible sections (animated <details>) ---------- */
  const easing = 'cubic-bezier(.22,.8,.24,1)';
  const setOpen = (d, wantOpen) => {
    if (d.open === wantOpen) return;
    const body = $('.acc-body', d);
    if (reduceMotion) { d.open = wantOpen; return; }
    if (d._anim) d._anim.cancel();
    if (wantOpen) {
      d.open = true;
      const h = body.offsetHeight;
      d._anim = body.animate([{ height: '0px', opacity: 0 }, { height: h + 'px', opacity: 1 }], { duration: 380, easing });
      d._anim.onfinish = () => { d._anim = null; };
    } else {
      const h = body.offsetHeight;
      d._anim = body.animate([{ height: h + 'px', opacity: 1 }, { height: '0px', opacity: 0 }], { duration: 300, easing });
      d._anim.onfinish = () => { d.open = false; d._anim = null; };
    }
  };
  const syncToggleAll = card => {
    const all = $$('details.acc', card);
    const btn = $('[data-toggle-all]', card);
    if (btn) btn.textContent = all.every(d => d.open) ? 'Collapse all' : 'Expand all';
  };
  $$('details.acc').forEach(d => {
    $('summary', d).addEventListener('click', e => {
      e.preventDefault();
      setOpen(d, !d.open);
      setTimeout(() => syncToggleAll(d.closest('.project-card')), 420);
    });
  });
  $$('[data-toggle-all]').forEach(btn => {
    const card = btn.closest('.project-card');
    syncToggleAll(card);
    btn.addEventListener('click', () => {
      const all = $$('details.acc', card);
      const open = !all.every(d => d.open);
      all.forEach(d => setOpen(d, open));
      btn.textContent = open ? 'Collapse all' : 'Expand all';
    });
  });

  /* ---------- Projects carousel ---------- */
  const track = $('.project-track');
  const cards = $$('.project-card', track);
  const dots = $$('.dot');
  const counter = $('.counter');
  const prev = $('.side-arrow.prev');
  const next = $('.side-arrow.next');
  let current = 0;

  const setActive = i => {
    current = i;
    cards.forEach((c, j) => c.classList.toggle('is-active', j === i));
    dots.forEach((d, j) => d.classList.toggle('on', j === i));
    counter.textContent = `${i + 1} / ${cards.length}`;
    prev.classList.toggle('is-hidden', i === 0);
    next.classList.toggle('is-hidden', i === cards.length - 1);
    if (cards[i - 1]) $('.sa-label', prev).textContent = cards[i - 1].dataset.title;
    if (cards[i + 1]) $('.sa-label', next).textContent = cards[i + 1].dataset.title;
  };
  const goTo = (i, smooth = true) => {
    i = Math.max(0, Math.min(cards.length - 1, i));
    const c = cards[i];
    const left = c.offsetLeft - (track.clientWidth - c.offsetWidth) / 2;
    track.scrollTo({ left, behavior: smooth ? behavior : 'auto' });
    setActive(i);
  };
  const stopNudge = () => { prev.classList.remove('nudge'); next.classList.remove('nudge'); };

  let raf;
  track.addEventListener('scroll', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      const mid = track.scrollLeft + track.clientWidth / 2;
      let best = 0, dist = Infinity;
      cards.forEach((c, i) => {
        const d = Math.abs(c.offsetLeft + c.offsetWidth / 2 - mid);
        if (d < dist) { dist = d; best = i; }
      });
      if (best !== current) { setActive(best); stopNudge(); }
    });
  }, { passive: true });

  prev.addEventListener('click', () => { stopNudge(); goTo(current - 1); });
  next.addEventListener('click', () => { stopNudge(); goTo(current + 1); });
  dots.forEach((d, i) => d.addEventListener('click', () => { stopNudge(); goTo(i); }));
  cards.forEach((c, i) => c.addEventListener('click', e => {
    if (i !== current && !e.target.closest('a, button, summary')) goTo(i);
  }));
  track.addEventListener('keydown', e => {
    if (e.target !== track) return;
    if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowLeft')  { e.preventDefault(); goTo(current - 1); }
  });
  setActive(0);
  addEventListener('resize', () => goTo(current, false));

  /* ---------- Homepage cards (and the decade badge) -> the matching project ---------- */
  const openProject = i => {
    goTo(i, false);
    $('#projects').scrollIntoView({ behavior });
    history.replaceState(null, '', '#projects');
    setTimeout(() => {
      const target = cards[i];
      target.classList.remove('pulse');
      void target.offsetWidth;
      target.classList.add('pulse');
      setTimeout(() => target.classList.remove('pulse'), 2800);
    }, reduceMotion ? 0 : 700);
  };

  const heroTrack = $('.hero-cards');
  $$('.hero-card').forEach(card => {
    // hover: bring the card to the middle of the row if it is cut off
    card.addEventListener('pointerenter', e => {
      if (e.pointerType !== 'mouse') return;
      const wrap = card.parentElement.getBoundingClientRect();
      const box = heroTrack.getBoundingClientRect();
      const visibleRight = Math.min(box.right, innerWidth);
      if (wrap.left < box.left + 8 || wrap.right > visibleRight - 8) {
        const shift = (wrap.left + wrap.width / 2) - (box.left + (visibleRight - box.left) / 2);
        heroTrack.scrollTo({ left: heroTrack.scrollLeft + shift, behavior });
      }
    });
    // press: go to Projects and slide to the same card
    card.addEventListener('click', e => { e.preventDefault(); openProject(+card.dataset.index); });
  });

  /* ---------- Demo videos: play only while visible (saves battery and bandwidth) ---------- */
  const demoVideos = $$('video.demo-video');
  if (demoVideos.length) {
    const videoObserver = new IntersectionObserver(entries => {
      entries.forEach(e => {
        const v = e.target;
        if (e.isIntersecting) v.play().catch(() => {});
        else v.pause();
      });
    }, { threshold: 0.25 });
    demoVideos.forEach(v => {
      if (reduceMotion) {                       // visitors who asked for less motion get a normal player
        v.removeAttribute('autoplay'); v.pause(); v.controls = true;
      } else {
        videoObserver.observe(v);
      }
    });
  }

  /* ---------- Copy email + toast ---------- */
  const toast = $('.toast');
  const toastMsg = $('.toast-msg');
  let toastTimer;
  const showToast = msg => {
    hideSlideHint();
    toastMsg.textContent = msg;
    toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('show'), 2000);
  };
  const copyText = async text => {
    try { await navigator.clipboard.writeText(text); return true; }
    catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text; ta.setAttribute('readonly', '');
      ta.style.cssText = 'position:fixed;opacity:0';
      document.body.appendChild(ta); ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (_) {}
      ta.remove();
      return ok;
    }
  };
  $$('[data-copy]').forEach(btn => {
    btn.addEventListener('click', async () => {
      const ok = await copyText(btn.dataset.copy);
      showToast(ok ? 'Copied!' : 'Could not copy. Select the address instead.');
      if (ok) {
        btn.classList.add('done');
        setTimeout(() => btn.classList.remove('done'), 1800);
      }
    });
  });

  /* ---------- Slide hint toast ----------
     Appears once per sliding row, the first time it is on screen.
     It goes away on its own, or as soon as the visitor slides that row. */
  const slideToast = $('.slide-toast');
  const slideMsg = $('.st-msg', slideToast);
  const touch = matchMedia('(pointer:coarse)').matches;
  let slideTimer, slideDelay, slideOwner = null;

  function hideSlideHint() {
    clearTimeout(slideTimer); clearTimeout(slideDelay);
    slideToast.classList.remove('show');
    slideOwner = null;
  }
  const hintText = noun => {
    if (noun === 'project') return touch ? 'Swipe to see the next project' : 'Use the arrows or drag to see the next project';
    return touch ? `Swipe to see more ${noun}` : `Drag sideways to see more ${noun}`;
  };
  const slideRows = $$('[data-slide-noun]');
  const shown = new WeakSet();
  const hintObserver = new IntersectionObserver(entries => {
    entries.forEach(e => {
      const row = e.target;
      // tall rows (the project cards) count as "in view" once they fill 40% of the screen
      const enough = e.intersectionRect.height >= Math.min(e.boundingClientRect.height * 0.35, innerHeight * 0.4);
      if (!e.isIntersecting || !enough || shown.has(row)) return;
      if (row.scrollWidth <= row.clientWidth + 8) return;        // nothing to slide
      shown.add(row);
      hintObserver.unobserve(row);
      clearTimeout(slideDelay);
      slideDelay = setTimeout(() => {
        if (!row.matches(':not([data-slid])')) return;           // visitor already slid it
        slideOwner = row;
        slideMsg.textContent = hintText(row.dataset.slideNoun);
        slideToast.classList.add('show');
        slideTimer = setTimeout(hideSlideHint, 4800);
      }, row === heroTrack ? 2600 : 700);
    });
  }, { threshold: Array.from({ length: 21 }, (_, i) => i / 20) });
  slideRows.forEach(row => {
    hintObserver.observe(row);
    let startLeft = row.scrollLeft;
    row.addEventListener('scroll', () => {
      if (Math.abs(row.scrollLeft - startLeft) > 24) {
        row.setAttribute('data-slid', '');
        if (slideOwner === row) hideSlideHint();
      }
    }, { passive: true });
  });

  /* ---------- "My top decade" badge (hidden until data-decade is filled in) ---------- */
  const badge = $('.decade-badge');
  if (badge && badge.dataset.decade) {
    $('.decade-value', badge).textContent = badge.dataset.decade;
    badge.addEventListener('click', e => { e.preventDefault(); openProject(+badge.dataset.index); });
  }

  /* ---------- Subtle pointer parallax on the hero blobs ---------- */
  const hero = $('.hero');
  if (!reduceMotion && matchMedia('(pointer:fine)').matches) {
    const blobs = $$('.blob', hero);
    hero.addEventListener('pointermove', e => {
      const x = (e.clientX / innerWidth - 0.5) * 40;
      const y = (e.clientY / innerHeight - 0.5) * 40;
      blobs.forEach((b, i) => { b.style.translate = `${x * (i + 1)}px ${y * (i + 1)}px`; });
    });
  }
})();
