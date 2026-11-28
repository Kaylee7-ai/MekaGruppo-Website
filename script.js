
/* MekaGruppo shared interactions — vanilla JavaScript */
(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  // Mobile navigation drawer
  const menuButton = document.querySelector('.menu, [data-menu-toggle]');
  const navigation = document.querySelector('.navlinks, [data-mobile-nav]');
  if (menuButton && navigation) {
    const closeMenu = () => {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      document.body.classList.remove('mobile-drawer-open');
    };
    menuButton.addEventListener('click', () => {
      const isOpen = navigation.classList.toggle('open');
      menuButton.setAttribute('aria-expanded', String(isOpen));
      document.body.classList.toggle('mobile-drawer-open', isOpen);
    });
    navigation.querySelectorAll('a').forEach(link => link.addEventListener('click', closeMenu));
    document.addEventListener('keydown', event => { if (event.key === 'Escape') closeMenu(); });
  }

  // Highlight current navigation destination.
  const currentPage = location.pathname.split('/').filter(Boolean).pop() || 'index.html';
  document.querySelectorAll('.navlinks a, [data-mobile-nav] a').forEach(link => {
    const target = (link.getAttribute('href') || '').split(/[?#]/)[0].split('/').pop();
    if (target === currentPage) link.classList.add('active');
  });

  // Four-pillar stage switcher. Buttons may provide their own preview copy and image.
  const stage = document.querySelector('[data-pillar-stage], .pillar-stage, .home-hero');
  const pillarButtons = [...document.querySelectorAll('[data-pillar]')];
  const pillarDefaults = [
    { title: 'Strategy creates direction.', copy: 'Build a clear point of view, define the opportunity and align every move.', href: 'services.html#strategy' },
    { title: 'Experiences bring people together.', copy: 'Turn ideas into memorable gatherings, cultural moments and activations.', href: 'services.html#events' },
    { title: 'Digital makes connection travel.', copy: 'Shape campaigns, media conversations and audience engagement.', href: 'services.html#digital' },
    { title: 'An ecosystem multiplies possibility.', copy: 'Connect platforms, communities and partners around shared interests.', href: 'ecosystem.html' }
  ];
  pillarButtons.forEach(button => button.addEventListener('click', () => {
    const index = Number(button.dataset.pillar);
    const fallback = pillarDefaults[index];
    if (!fallback) return;
    const data = {
      title: button.dataset.title || fallback.title,
      copy: button.dataset.copy || fallback.copy,
      href: button.dataset.href || fallback.href,
      image: button.dataset.image || ''
    };
    if (stage) {
      stage.dataset.pillar = String(index);
      stage.classList.add('is-changing');
      window.setTimeout(() => stage.classList.remove('is-changing'), reducedMotion ? 0 : 420);
    }
    pillarButtons.forEach((item, itemIndex) => {
      const active = itemIndex === index;
      item.classList.toggle('active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    const title = document.querySelector('[data-pillar-title]');
    const copy = document.querySelector('[data-pillar-copy]');
    const link = document.querySelector('[data-pillar-link]');
    const image = document.querySelector('[data-pillar-image]');
    if (title) title.textContent = data.title;
    if (copy) copy.textContent = data.copy;
    if (link) link.href = data.href;
    if (image && data.image) image.src = data.image;
  }));

  // Pointer parallax for the hero sculpture or image.
  const parallaxTarget = document.querySelector('[data-parallax]');
  const parallaxRoot = parallaxTarget?.closest('[data-parallax-root], .home-hero, .hero-stage');
  if (parallaxTarget && parallaxRoot && finePointer && !reducedMotion) {
    parallaxRoot.addEventListener('pointermove', event => {
      const rect = parallaxRoot.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      parallaxTarget.style.transform = `rotateY(${x * 5}deg) rotateX(${-y * 4}deg) translateZ(8px)`;
    });
    parallaxRoot.addEventListener('pointerleave', () => {
      parallaxTarget.style.transform = '';
    });
  }

  // Reveal elements as they enter the viewport.
  const revealItems = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reducedMotion) {
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    }), { threshold: 0.12 });
    revealItems.forEach(item => observer.observe(item));
  } else {
    revealItems.forEach(item => item.classList.add('visible'));
  }

  // Initiative carousel: arrow controls, optional dots, keyboard and swipe.
  const track = document.querySelector('[data-carousel-track], .initiative-track');
  if (track) {
    const cards = [...track.children];
    const prev = document.querySelector('[data-carousel-prev]');
    const next = document.querySelector('[data-carousel-next]');
    const dotsWrap = document.querySelector('[data-carousel-dots]');
    let index = 0;
    let pointerStart = null;
    const visibleCount = () => window.matchMedia('(max-width:720px)').matches ? 1 :
      window.matchMedia('(max-width:980px)').matches ? 2 : 4;
    const maxIndex = () => Math.max(0, cards.length - visibleCount());
    const stepSize = () => cards[0] ? cards[0].getBoundingClientRect().width +
      (parseFloat(getComputedStyle(track).gap) || 0) : 0;
    const render = () => {
      index = Math.max(0, Math.min(index, maxIndex()));
      track.style.transform = `translateX(-${index * stepSize()}px)`;
      if (prev) prev.disabled = index === 0;
      if (next) next.disabled = index >= maxIndex();
      if (dotsWrap) [...dotsWrap.children].forEach((dot, dotIndex) =>
        dot.setAttribute('aria-current', String(dotIndex === index)));
    };
    if (dotsWrap && cards.length) {
      dotsWrap.replaceChildren();
      for (let i = 0; i <= maxIndex(); i++) {
        const dot = document.createElement('button');
        dot.type = 'button';
        dot.setAttribute('aria-label', `Go to initiative ${i + 1}`);
        dot.addEventListener('click', () => { index = i; render(); });
        dotsWrap.append(dot);
      }
    }
    prev?.addEventListener('click', () => { index--; render(); });
    next?.addEventListener('click', () => { index++; render(); });
    track.addEventListener('keydown', event => {
      if (event.key === 'ArrowRight') { index++; render(); }
      if (event.key === 'ArrowLeft') { index--; render(); }
    });
    track.addEventListener('pointerdown', event => { pointerStart = event.clientX; });
    track.addEventListener('pointerup', event => {
      if (pointerStart === null) return;
      const delta = event.clientX - pointerStart;
      if (Math.abs(delta) > 45) { index += delta < 0 ? 1 : -1; render(); }
      pointerStart = null;
    });
    window.addEventListener('resize', render);
    render();
  }

  // Contact form service preselection supports both ?service= and legacy ?interest=.
  const serviceSelect = document.querySelector('select[name="service"], select[name="interest"]');
  const params = new URLSearchParams(location.search);
  const requestedService = params.get('service') || params.get('interest');
  if (serviceSelect && requestedService) {
    const requested = requestedService.trim().toLowerCase();
    const option = [...serviceSelect.options].find(item =>
      item.value.trim().toLowerCase() === requested || item.textContent.trim().toLowerCase() === requested
    );
    if (option) serviceSelect.value = option.value;
    document.querySelectorAll('[data-interest-pill], .interest-pill').forEach(pill => {
      const active = (pill.dataset.value || pill.textContent).trim().toLowerCase() === requested;
      pill.classList.toggle('active', active);
      pill.setAttribute('aria-pressed', String(active));
    });
  }

  // Clickable interest pills sync with the select field.
  document.querySelectorAll('[data-interest-pill], .interest-pill').forEach(pill => {
    pill.addEventListener('click', () => {
      const value = pill.dataset.value || pill.textContent.trim();
      document.querySelectorAll('[data-interest-pill], .interest-pill').forEach(item => {
        const active = item === pill;
        item.classList.toggle('active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      if (serviceSelect) {
        const option = [...serviceSelect.options].find(item =>
          item.value.toLowerCase() === value.toLowerCase() || item.textContent.trim().toLowerCase() === value.toLowerCase()
        );
        if (option) serviceSelect.value = option.value;
      }
    });
  });

  // The form displays a confirmation state. No submission is claimed unless
  // a real endpoint is configured by the site owner.
  document.querySelectorAll('[data-contact-form]').forEach(form => {
    form.addEventListener('submit', event => {
      event.preventDefault();
      if (!form.reportValidity()) return;
      const success = form.querySelector('[data-form-success]');
      if (success) {
        success.hidden = false;
        success.textContent = form.dataset.successMessage || 'Thank you. Your enquiry has been prepared. Please use the contact details provided to send it to the MekaGruppo team.';
      }
      form.classList.add('submitted');
      form.querySelector('[type="submit"]')?.setAttribute('disabled', 'disabled');
    });
  });

  document.querySelectorAll('[data-year]').forEach(node => {
    node.textContent = String(new Date().getFullYear());
  });
})();
