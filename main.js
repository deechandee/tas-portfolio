/* ==========================================================================
   TAS STUDIO — PORTFOLIO ENGINE, ICONIC HERO ZOOM & KINETIC ANIMATIONS
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  const hasGSAP = typeof window.gsap !== 'undefined';
  const hasScrollTrigger = typeof window.ScrollTrigger !== 'undefined';
  const hasLenis = typeof window.Lenis !== 'undefined';

  if (hasGSAP && hasScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const CATEGORIES = window.TAS_CATEGORIES || [];
  const PRODUCTS = window.TAS_PRODUCTS || [];
  const TECH_PILLARS = window.TAS_TECH_PILLARS || [];
  const categoryMap = new Map(CATEGORIES.map((c) => [c.id, c]));

  let activeCategory = 'all';
  let lenisInstance = null;
  let cardParallaxTriggers = [];

  /* --------------------------------------------------------------------------
     0. Interactive Ambient Cosmic Particle Canvas (Hero Backdrop)
     -------------------------------------------------------------------------- */
  function initAmbientParticles() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);
    let pointerX = width * 0.5;
    let pointerY = height * 0.5;

    const particleCount = Math.min(72, Math.max(36, Math.floor(width / 22)));
    const particles = Array.from({ length: particleCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.28,
      vy: (Math.random() - 0.5) * 0.28,
      r: Math.random() * 1.55 + 0.45,
      alpha: Math.random() * 0.55 + 0.18,
      tint: Math.random() > 0.72 ? '129, 140, 248' : '255, 255, 255'
    }));

    window.addEventListener('resize', () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    window.addEventListener('mousemove', (e) => {
      pointerX = e.clientX;
      pointerY = e.clientY;
    });

    function frame() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        // Subtle attraction/repulsion halo around pointer
        const dx = pointerX - p.x;
        const dy = pointerY - p.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 180 && dist > 1) {
          p.x -= (dx / dist) * 0.22;
          p.y -= (dy / dist) * 0.22;
        }

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.tint}, ${p.alpha})`;
        ctx.fill();

        // Delicate neural links between close particles
        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const ldist = Math.hypot(p.x - q.x, p.y - q.y);
          if (ldist < 115) {
            const lineAlpha = (1 - ldist / 115) * 0.11;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(165, 180, 252, ${lineAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }

      requestAnimationFrame(frame);
    }

    frame();
  }

  initAmbientParticles();

  /* --------------------------------------------------------------------------
     1. Render Portfolio Filter Bar, Products Grid & Tech Stack Matrix
     -------------------------------------------------------------------------- */
  const filterBarEl = document.getElementById('category-filter-bar');
  const portfolioGridEl = document.getElementById('portfolio-grid');
  const visibleCountEl = document.getElementById('visible-count');
  const totalCountEl = document.getElementById('total-count');
  const techPillarsGridEl = document.getElementById('tech-pillars-grid');

  if (totalCountEl) {
    totalCountEl.textContent = String(PRODUCTS.length);
  }

  function getCategoryCount(catId) {
    if (catId === 'all') return PRODUCTS.length;
    return PRODUCTS.filter((p) => p.categories.includes(catId)).length;
  }

  function renderFilterBar() {
    if (!filterBarEl) return;
    filterBarEl.innerHTML = CATEGORIES.map((cat) => {
      const count = getCategoryCount(cat.id);
      const isActive = cat.id === activeCategory;
      return `
        <button
          type="button"
          class="filter-pill btn-hover-trigger ${isActive ? 'active' : ''}"
          data-category="${cat.id}"
          role="tab"
          aria-selected="${isActive}"
        >
          <span>${cat.label}</span>
          <span class="pill-count">${count}</span>
        </button>
      `;
    }).join('');
  }

  function getStatusClass(product) {
    if (product.liveUrl) return 'is-live';
    if (product.visibility === 'private') return 'is-private';
    return 'is-open';
  }

  function createProductCardHTML(product, index, totalVisible) {
    const isFeatured = index === 0 && totalVisible >= 3;
    const statusClass = getStatusClass(product);

    const catTagsHTML = product.categories
      .map((catId) => {
        const cat = categoryMap.get(catId);
        return `<span class="project-cat-tag">${cat ? cat.label : catId}</span>`;
      })
      .join('');

    const visibleStack = product.techStack.slice(0, isFeatured ? 7 : 5);
    const remainingCount = product.techStack.length - visibleStack.length;
    const stackHTML =
      visibleStack.map((tech) => `<span class="tech-chip">${tech}</span>`).join('') +
      (remainingCount > 0 ? `<span class="tech-chip tech-chip-more">+${remainingCount}</span>` : '');

    const liveBtnLabel = product.liveLabel || 'LIVE DEMO ↗';
    const liveBtnHTML = product.liveUrl
      ? `<a href="${product.liveUrl}" target="_blank" rel="noopener noreferrer" class="card-btn card-btn-outline btn-hover-trigger" data-stop-modal="true">${liveBtnLabel}</a>`
      : '';

    const githubBtnHTML = product.githubUrl
      ? `<a href="${product.githubUrl}" target="_blank" rel="noopener noreferrer" class="card-btn card-btn-ghost btn-hover-trigger" data-stop-modal="true">GITHUB</a>`
      : `<span class="private-lock-tag">${product.badgeNote || '🔒 PRIVATE CLIENT BUILD'}</span>`;

    return `
      <article
        class="portfolio-card spotlight-card tilt-card card-hover-trigger ${isFeatured ? 'featured-wide' : ''}"
        data-product-id="${product.id}"
      >
        <div class="project-img-wrapper">
          <img
            src="${product.image}"
            alt="${product.title} — ${product.subtitle}"
            class="project-img"
            loading="lazy"
            onerror="this.onerror=null;this.src='${product.fallbackImage}';"
          />
          <div class="project-media-badges">
            <span class="project-status-badge ${statusClass}">${product.status}</span>
            <span class="project-index-chip">${product.number} // ${product.year}</span>
          </div>
        </div>

        <div class="project-card-body">
          <div class="project-cat-row">${catTagsHTML}</div>
          <h3 class="project-title">${product.title}</h3>
          <p class="project-subtitle">${product.subtitle}</p>
          <p class="project-summary">${product.summary}</p>

          <div class="project-stack-section">
            <span class="stack-micro-label">TECH STACK</span>
            <div class="project-stack-list">${stackHTML}</div>
          </div>

          <div class="project-card-actions">
            <button type="button" class="card-btn card-btn-primary btn-hover-trigger" data-open-modal="${product.id}">
              CASE STUDY
            </button>
            ${liveBtnHTML}
            ${githubBtnHTML}
          </div>
        </div>
      </article>
    `;
  }

  function bindCardScrollParallax() {
    if (!hasGSAP || !hasScrollTrigger || !portfolioGridEl) return;

    // Clean up old parallax ScrollTriggers when filtering
    cardParallaxTriggers.forEach((st) => st.kill());
    cardParallaxTriggers = [];

    const cards = portfolioGridEl.querySelectorAll('.portfolio-card');
    cards.forEach((card) => {
      const img = card.querySelector('.project-img');
      if (!img) return;
      const tween = gsap.fromTo(
        img,
        { yPercent: -6 },
        {
          yPercent: 6,
          ease: 'none',
          scrollTrigger: {
            trigger: card,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true
          }
        }
      );
      if (tween.scrollTrigger) cardParallaxTriggers.push(tween.scrollTrigger);
    });
  }

  function renderProducts(category = 'all', animate = false) {
    if (!portfolioGridEl) return;

    const filtered =
      category === 'all'
        ? PRODUCTS
        : PRODUCTS.filter((p) => p.categories.includes(category));

    portfolioGridEl.innerHTML = filtered
      .map((product, idx) => createProductCardHTML(product, idx, filtered.length))
      .join('');

    if (visibleCountEl) {
      visibleCountEl.textContent = String(filtered.length);
    }

    if (animate && hasGSAP) {
      gsap.fromTo(
        portfolioGridEl.querySelectorAll('.portfolio-card'),
        { opacity: 0, y: 34, scale: 0.96 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.65,
          stagger: 0.07,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );
    }

    bindCardScrollParallax();

    if (hasScrollTrigger) {
      requestAnimationFrame(() => ScrollTrigger.refresh());
    }
  }

  function renderTechPillars() {
    if (!techPillarsGridEl) return;
    techPillarsGridEl.innerHTML = TECH_PILLARS.map((pillar) => {
      const itemsHTML = pillar.items
        .map((item) => `<span class="pillar-tech-pill">${item}</span>`)
        .join('');
      return `
        <article class="tech-pillar-card spotlight-card">
          <div class="pillar-head">
            <span class="pillar-index">${pillar.index}</span>
            <h3 class="pillar-title">${pillar.title}</h3>
          </div>
          <p class="pillar-desc">${pillar.desc}</p>
          <div class="pillar-tags">${itemsHTML}</div>
        </article>
      `;
    }).join('');
  }

  renderFilterBar();
  renderProducts('all', false);
  renderTechPillars();

  /* --------------------------------------------------------------------------
     2. Category Filter Interaction & Capability / Marquee Quick-Jump
     -------------------------------------------------------------------------- */
  function selectCategory(catId, scrollToPortfolio = false) {
    activeCategory = catId;
    renderFilterBar();
    renderProducts(catId, true);

    if (scrollToPortfolio) {
      const target = document.getElementById('portfolio');
      if (target) {
        if (lenisInstance) {
          lenisInstance.scrollTo(target, { offset: -20, duration: 1.3 });
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  }

  if (filterBarEl) {
    filterBarEl.addEventListener('click', (e) => {
      const btn = e.target.closest('.filter-pill');
      if (!btn) return;
      const catId = btn.dataset.category;
      if (catId && catId !== activeCategory) {
        selectCategory(catId, false);
      }
    });
  }

  document.querySelectorAll('[data-jump-cat]').forEach((el) => {
    el.addEventListener('click', () => {
      const catId = el.getAttribute('data-jump-cat');
      if (catId) selectCategory(catId, true);
    });
  });

  /* --------------------------------------------------------------------------
     3. Project Inspector Modal
     -------------------------------------------------------------------------- */
  const modalEl = document.getElementById('project-modal');
  const modalBackdrop = document.getElementById('modal-backdrop');
  const modalCloseBtn = document.getElementById('modal-close-btn');
  const modalScrollArea = document.getElementById('modal-scroll-area');

  const modalImage = document.getElementById('modal-image');
  const modalStatus = document.getElementById('modal-status');
  const modalIndexYear = document.getElementById('modal-index-year');
  const modalCategories = document.getElementById('modal-categories');
  const modalTitle = document.getElementById('modal-title');
  const modalSubtitle = document.getElementById('modal-subtitle');
  const modalSummary = document.getElementById('modal-summary');
  const modalActions = document.getElementById('modal-actions');
  const modalHighlights = document.getElementById('modal-highlights');
  const modalArchGroups = document.getElementById('modal-arch-groups');

  function openProjectModal(productId) {
    const product = PRODUCTS.find((p) => p.id === productId);
    if (!product || !modalEl) return;

    modalImage.src = product.image;
    modalImage.alt = product.title;
    modalImage.onerror = () => {
      modalImage.onerror = null;
      modalImage.src = product.fallbackImage;
    };

    modalStatus.className = `project-status-badge ${getStatusClass(product)}`;
    modalStatus.textContent = product.status;
    modalIndexYear.textContent = `${product.number} // ${product.year}`;

    modalCategories.innerHTML = product.categories
      .map((catId) => {
        const cat = categoryMap.get(catId);
        return `<span class="project-cat-tag">${cat ? cat.label : catId}</span>`;
      })
      .join('');

    modalTitle.textContent = product.title;
    modalSubtitle.textContent = product.subtitle;
    modalSummary.textContent = product.summary;

    const actions = [];
    if (product.liveUrl) {
      actions.push(
        `<a href="${product.liveUrl}" target="_blank" rel="noopener noreferrer" class="card-btn card-btn-primary btn-hover-trigger">${product.liveLabel || 'LAUNCH LIVE DEMO ↗'}</a>`
      );
    }
    if (product.githubUrl) {
      actions.push(
        `<a href="${product.githubUrl}" target="_blank" rel="noopener noreferrer" class="card-btn card-btn-outline btn-hover-trigger">VIEW GITHUB REPO ↗</a>`
      );
    }
    if (!product.liveUrl && !product.githubUrl) {
      actions.push(
        `<span class="project-status-badge is-private">PRIVATE PRODUCTION ARCHITECTURE · DEMO ON REQUEST</span>`
      );
    }
    modalActions.innerHTML = actions.join('');

    modalHighlights.innerHTML = product.highlights
      .map((item) => `<li>${item}</li>`)
      .join('');

    const archLabels = {
      frontend: 'Frontend & Experience',
      backend: 'Backend & Core Logic',
      dataAndOps: 'Data, Automation & Infrastructure'
    };

    modalArchGroups.innerHTML = Object.entries(product.architecture)
      .map(
        ([key, items]) => `
        <div class="arch-group">
          <span class="arch-group-label">${archLabels[key] || key}</span>
          <div class="arch-pill-list">
            ${items.map((tech) => `<span class="tech-chip">${tech}</span>`).join('')}
          </div>
        </div>
      `
      )
      .join('');

    if (modalScrollArea) modalScrollArea.scrollTop = 0;

    modalEl.classList.add('open');
    modalEl.setAttribute('aria-hidden', 'false');
    document.body.classList.add('modal-open');
    if (lenisInstance) lenisInstance.stop();
  }

  function closeProjectModal() {
    if (!modalEl || !modalEl.classList.contains('open')) return;
    modalEl.classList.remove('open');
    modalEl.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('modal-open');
    if (lenisInstance) lenisInstance.start();
  }

  if (portfolioGridEl) {
    portfolioGridEl.addEventListener('click', (e) => {
      if (e.target.closest('[data-stop-modal="true"]')) return;
      const modalTrigger = e.target.closest('[data-open-modal]');
      if (modalTrigger) {
        openProjectModal(modalTrigger.getAttribute('data-open-modal'));
        return;
      }
      const card = e.target.closest('.portfolio-card');
      if (card) openProjectModal(card.getAttribute('data-product-id'));
    });
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeProjectModal);
  if (modalBackdrop) modalBackdrop.addEventListener('click', closeProjectModal);

  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeProjectModal();
      closeMobileMenu();
    }
  });

  /* --------------------------------------------------------------------------
     4. Mobile Menu Drawer
     -------------------------------------------------------------------------- */
  const mobileToggle = document.getElementById('mobile-menu-toggle');
  const mobileDrawer = document.getElementById('mobile-nav-drawer');

  function closeMobileMenu() {
    if (!mobileDrawer || !mobileDrawer.classList.contains('open')) return;
    mobileDrawer.classList.remove('open');
    mobileDrawer.setAttribute('aria-hidden', 'true');
    mobileToggle.classList.remove('active');
    mobileToggle.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('menu-open');
    if (lenisInstance) lenisInstance.start();
  }

  if (mobileToggle && mobileDrawer) {
    mobileToggle.addEventListener('click', () => {
      const willOpen = !mobileDrawer.classList.contains('open');
      mobileDrawer.classList.toggle('open', willOpen);
      mobileDrawer.setAttribute('aria-hidden', String(!willOpen));
      mobileToggle.classList.toggle('active', willOpen);
      mobileToggle.setAttribute('aria-expanded', String(willOpen));
      document.body.classList.toggle('menu-open', willOpen);
      if (lenisInstance) {
        if (willOpen) lenisInstance.stop();
        else lenisInstance.start();
      }
    });

    mobileDrawer.querySelectorAll('.mobile-nav-link').forEach((link) => {
      link.addEventListener('click', (e) => {
        e.preventDefault();
        const targetId = link.getAttribute('href');
        closeMobileMenu();
        setTimeout(() => scrollToAnchor(targetId), 120);
      });
    });
  }

  /* --------------------------------------------------------------------------
     5. Event-Delegated Custom Cursor, Spotlight Glow, 3D Tilt & Magnetic Buttons
     -------------------------------------------------------------------------- */
  const customCursor = document.querySelector('.custom-cursor');
  const dot = document.querySelector('.cursor-dot');
  const circle = document.querySelector('.cursor-circle');
  const supportsHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (supportsHover && hasGSAP) {
    if (customCursor && dot && circle) {
      let mouseX = window.innerWidth / 2;
      let mouseY = window.innerHeight / 2;

      window.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
      });

      const setDotX = gsap.quickTo(dot, 'x', { duration: 0.08, ease: 'power3.out' });
      const setDotY = gsap.quickTo(dot, 'y', { duration: 0.08, ease: 'power3.out' });
      const setCircleX = gsap.quickTo(circle, 'x', { duration: 0.22, ease: 'power2.out' });
      const setCircleY = gsap.quickTo(circle, 'y', { duration: 0.22, ease: 'power2.out' });

      gsap.ticker.add(() => {
        setDotX(mouseX);
        setDotY(mouseY);
        setCircleX(mouseX);
        setCircleY(mouseY);
      });

      document.addEventListener('mouseover', (e) => {
        const projectCard = e.target.closest('.portfolio-card');
        const interactiveEl = e.target.closest(
          'a, button, .btn-hover-trigger, .capability-card, .filter-pill, .cap-jump-pill, .marquee-item'
        );

        if (interactiveEl) {
          customCursor.classList.remove('hovering-project');
          customCursor.classList.add('hovering-link');
        } else if (projectCard) {
          customCursor.classList.remove('hovering-link');
          customCursor.classList.add('hovering-project');
        } else {
          customCursor.classList.remove('hovering-link', 'hovering-project');
        }
      });
    }

    // Delegated Radial Spotlight + Subtle 3D Micro-Tilt on Portfolio Cards
    document.addEventListener('mousemove', (e) => {
      const spotCard = e.target.closest('.spotlight-card');
      if (spotCard) {
        const rect = spotCard.getBoundingClientRect();
        const relX = e.clientX - rect.left;
        const relY = e.clientY - rect.top;
        spotCard.style.setProperty('--mx', `${relX}px`);
        spotCard.style.setProperty('--my', `${relY}px`);

        if (spotCard.classList.contains('tilt-card')) {
          const rx = ((relY / rect.height) - 0.5) * -4.2;
          const ry = ((relX / rect.width) - 0.5) * 4.2;
          gsap.to(spotCard, {
            rotateX: rx,
            rotateY: ry,
            transformPerspective: 1000,
            duration: 0.45,
            ease: 'power2.out',
            overwrite: 'auto'
          });
        }
      }
    });

    document.addEventListener('mouseout', (e) => {
      const tiltCard = e.target.closest('.tilt-card');
      if (tiltCard && !tiltCard.contains(e.relatedTarget)) {
        gsap.to(tiltCard, {
          rotateX: 0,
          rotateY: 0,
          duration: 0.65,
          ease: 'elastic.out(1, 0.55)',
          overwrite: 'auto'
        });
      }
    });

    // Magnetic Pull Physics on Primary Buttons
    document.querySelectorAll('.magnetic-btn').forEach((btn) => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.24;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.28;
        gsap.to(btn, { x: dx, y: dy, duration: 0.35, ease: 'power3.out' });
      });
      btn.addEventListener('mouseleave', () => {
        gsap.to(btn, { x: 0, y: 0, duration: 0.65, ease: 'elastic.out(1, 0.4)' });
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. Snappy Preloader Mechanics (Original TAS Reveal Cadence)
     -------------------------------------------------------------------------- */
  const preloader = document.getElementById('preloader');
  const percentEl = document.querySelector('.preloader-percentage');
  const barEl = document.querySelector('.preloader-bar');

  let loadCount = 0;

  const loaderInterval = setInterval(() => {
    if (loadCount < 100) {
      loadCount += Math.floor(Math.random() * 12) + 6;
      if (loadCount > 100) loadCount = 100;
      if (percentEl) percentEl.textContent = loadCount < 10 ? '0' + loadCount : String(loadCount);
      if (barEl) barEl.style.width = loadCount + '%';
    } else {
      clearInterval(loaderInterval);
      endPreloader();
    }
  }, 26);

  function endPreloader() {
    if (!hasGSAP) {
      if (preloader) preloader.style.display = 'none';
      initCoreAnimations();
      return;
    }

    const preloaderTL = gsap.timeline({
      onComplete: () => {
        if (preloader) preloader.style.display = 'none';
        initCoreAnimations();
      }
    });

    preloaderTL
      .to('.preloader-logo, .preloader-bar-container, .preloader-status', {
        opacity: 0,
        y: -20,
        duration: 0.5,
        stagger: 0.08,
        ease: 'power3.inOut'
      })
      .to('.preloader-bg-top', { yPercent: -100, duration: 0.9, ease: 'power4.inOut' }, '-=0.18')
      .to('.preloader-bg-bottom', { yPercent: 100, duration: 0.9, ease: 'power4.inOut' }, '<')
      .from('.main-header', { opacity: 0, y: -18, duration: 0.75, ease: 'power3.out' }, '-=0.5')
      .from('#hero-title-text', { scale: 0.88, opacity: 0, duration: 1.15, ease: 'power4.out' }, '-=0.58')
      .from('.hero-tagline, .hero-scroll-indicator', {
        opacity: 0,
        y: 20,
        duration: 0.9,
        stagger: 0.16,
        ease: 'power3.out'
      }, '-=0.75');
  }

  /* --------------------------------------------------------------------------
     7. Smooth Anchor Scroll Helper & Top Scroll Progress Laser
     -------------------------------------------------------------------------- */
  const progressBarEl = document.getElementById('scroll-progress-bar');

  function updateScrollProgress() {
    if (!progressBarEl) return;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const pct = Math.min(100, Math.max(0, (window.scrollY / maxScroll) * 100));
    progressBarEl.style.width = `${pct}%`;
  }

  window.addEventListener('scroll', updateScrollProgress, { passive: true });

  function scrollToAnchor(targetId) {
    if (!targetId || !targetId.startsWith('#')) return;
    if (targetId === '#footer') {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (lenisInstance) {
        lenisInstance.scrollTo(maxScroll, { duration: 1.6 });
      } else {
        window.scrollTo({ top: maxScroll, behavior: 'smooth' });
      }
      return;
    }
    const targetEl = document.querySelector(targetId);
    if (!targetEl) return;
    if (lenisInstance) {
      lenisInstance.scrollTo(targetEl, { offset: 0, duration: 1.35 });
    } else {
      targetEl.scrollIntoView({ behavior: 'smooth' });
    }
  }

  /* --------------------------------------------------------------------------
     8. Core Animations Initializer (Original Hero Zoom + Kinetic Motion Suite)
     -------------------------------------------------------------------------- */
  function initCoreAnimations() {
    // 8.1 Lenis Smooth Scroll
    if (hasLenis && hasGSAP) {
      lenisInstance = new Lenis({
        duration: 1.25,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        orientation: 'vertical',
        gestureOrientation: 'vertical',
        smoothWheel: true,
        wheelMultiplier: 1.0,
        smoothTouch: false
      });

      lenisInstance.on('scroll', () => {
        if (hasScrollTrigger) ScrollTrigger.update();
        updateScrollProgress();
      });

      gsap.ticker.add((time) => {
        lenisInstance.raf(time * 1000);
      });
      gsap.ticker.lagSmoothing(0);
    }

    // Bind smooth navigation anchors
    document.querySelectorAll('.nav-link, .cta-btn, .logo, .footer-scroll-link').forEach((anchor) => {
      anchor.addEventListener('click', function (e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#')) {
          e.preventDefault();
          scrollToAnchor(href);
        }
      });
    });

    if (!hasGSAP || !hasScrollTrigger) return;

    /* ------------------------------------------------------------------------
       8.2 ICONIC HERO LOGO ZOOM-THROUGH (Active on ALL Viewports!)
       Exact original TAS scale: 25 scroll-trigger zoom right through the "A"
       ------------------------------------------------------------------------ */
    const heroTL = gsap.timeline({
      scrollTrigger: {
        trigger: '#hero',
        start: 'top top',
        end: 'bottom top',
        scrub: true,
        pin: true,
        anticipatePin: 1
      }
    });

    heroTL
      .to('#hero-title-text', {
        scale: 25,
        opacity: 0,
        ease: 'power2.inOut'
      })
      .to('.hero-tagline', {
        opacity: 0,
        yPercent: -150,
        ease: 'power2.inOut'
      }, 0)
      .to('.hero-scroll-indicator', {
        opacity: 0,
        yPercent: 100,
        ease: 'power2.inOut'
      }, 0)
      .to('.hero-background-glow', {
        scale: 1.8,
        opacity: 0,
        ease: 'power2.inOut'
      }, 0)
      .to('.hero-aura-ring', {
        scale: 2.8,
        opacity: 0,
        ease: 'power2.inOut'
      }, 0);

    /* ------------------------------------------------------------------------
       8.3 AUTHORITY / CONVICTION PINNED WORD-BY-WORD REVEAL (All Viewports!)
       ------------------------------------------------------------------------ */
    const revealParagraph = document.getElementById('reveal-paragraph');
    if (revealParagraph && !revealParagraph.dataset.split) {
      const text = revealParagraph.textContent.trim();
      const words = text.split(/\s+/);
      revealParagraph.innerHTML = '';
      words.forEach((wordText) => {
        const span = document.createElement('span');
        span.classList.add('word');
        span.textContent = wordText;
        revealParagraph.appendChild(span);
      });
      revealParagraph.dataset.split = 'true';
    }

    const storyWords = document.querySelectorAll('#reveal-paragraph .word');
    gsap.timeline({
      scrollTrigger: {
        trigger: '#story',
        start: 'top top',
        end: 'bottom top',
        pin: true,
        scrub: true,
        anticipatePin: 1
      }
    }).to(storyWords, {
      opacity: 1,
      color: '#ffffff',
      stagger: 0.1,
      ease: 'power1.out'
    });

    /* ------------------------------------------------------------------------
       8.4 HORIZONTAL CAPABILITIES + WALKING SILHOUETTE + CURTAIN FOOTER
       Active on Desktop & Split-Screen (>= 769px)
       ------------------------------------------------------------------------ */
    const mm = gsap.matchMedia();

    mm.add('(min-width: 769px)', () => {
      const servicesSection = document.getElementById('services');
      const servicesTrack = document.querySelector('.services-track');
      const hudFill = document.getElementById('services-hud-fill');
      const hudStep = document.getElementById('services-hud-step');

      if (servicesSection && servicesTrack) {
        const horizontalTween = gsap.to(servicesTrack, {
          x: () => -(servicesTrack.scrollWidth - window.innerWidth),
          ease: 'none',
          scrollTrigger: {
            trigger: servicesSection,
            pin: true,
            scrub: true,
            start: 'top top',
            end: () => `+=${servicesTrack.scrollWidth - window.innerWidth}`,
            invalidateOnRefresh: true,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (hudFill) hudFill.style.width = `${(self.progress * 100).toFixed(1)}%`;
              if (hudStep) {
                const count = Math.min(8, Math.round(self.progress * 8));
                hudStep.textContent = `0${count} / 08`;
              }
            }
          }
        });

        gsap.utils.toArray('.capability-card').forEach((card) => {
          gsap.from(card, {
            y: 44,
            opacity: 0,
            scale: 0.96,
            duration: 0.65,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card.closest('.service-panel'),
              containerAnimation: horizontalTween,
              start: 'left right-=70',
              toggleActions: 'play none none reverse'
            }
          });
        });

        initWalkingSilhouette(servicesSection, servicesTrack);
      }
    });

    /* ------------------------------------------------------------------------
       8.4.5 PROJECT INQUIRY & FOOTER ENTRANCE REVEAL
       ------------------------------------------------------------------------ */
    gsap.from('.contact-info-col, .inquiry-form-card', {
      y: 42,
      opacity: 0,
      duration: 0.85,
      stagger: 0.14,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#contact',
        start: 'top 80%',
        once: true
      }
    });

    /* ------------------------------------------------------------------------
       8.5 KINETIC METRICS COUNT-UP, HEADINGS, CARDS PARALLAX & TECH WAVE
       ------------------------------------------------------------------------ */
    // Animated Studio Metrics Count-Up
    document.querySelectorAll('.count-up').forEach((el) => {
      const target = Number(el.dataset.target || 0);
      const pad = el.dataset.pad === 'true';
      const suffix = el.dataset.suffix || '';
      const counter = { val: 0 };

      gsap.to(counter, {
        val: target,
        duration: 1.5,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: el,
          start: 'top 88%',
          once: true
        },
        onUpdate: () => {
          const rounded = Math.round(counter.val);
          const formatted = pad && rounded < 10 ? `0${rounded}` : String(rounded);
          el.textContent = `${formatted}${suffix}`;
        }
      });
    });

    // Kinetic Section Heading Lift Reveals
    gsap.utils.toArray('.kinetic-heading').forEach((heading) => {
      gsap.from(heading, {
        y: 46,
        opacity: 0,
        duration: 0.9,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: heading,
          start: 'top 86%',
          once: true
        }
      });
    });

    // Portfolio Cards Initial Scroll Entrance + Scroll Image Parallax
    gsap.from('.portfolio-card', {
      y: 48,
      opacity: 0,
      duration: 0.75,
      stagger: 0.09,
      ease: 'power3.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '#portfolio-grid',
        start: 'top 84%',
        once: true
      }
    });
    bindCardScrollParallax();

    // Tech Pillars + Chip Wave Cascade
    gsap.from('.tech-pillar-card', {
      y: 36,
      opacity: 0,
      duration: 0.75,
      stagger: 0.1,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: '#tech-stack',
        start: 'top 80%',
        once: true
      }
    });

    gsap.from('.pillar-tech-pill', {
      y: 16,
      opacity: 0,
      scale: 0.92,
      duration: 0.45,
      stagger: { each: 0.022, from: 'start' },
      ease: 'power2.out',
      clearProps: 'transform',
      scrollTrigger: {
        trigger: '#tech-pillars-grid',
        start: 'top 78%',
        once: true
      }
    });

    ScrollTrigger.refresh();
  }

  /* --------------------------------------------------------------------------
     9. Transparent Cosmic Silhouette Walk-Cycle (Signature TAS Element)
     -------------------------------------------------------------------------- */
  function initWalkingSilhouette(servicesSection, servicesTrack) {
    const walkCycle = gsap.timeline({ paused: true, repeat: -1 });

    walkCycle
      .to('.hip-right', { rotation: 25, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.hip-right', { rotation: -25, duration: 0.5, ease: 'sine.inOut' }, 0.25)
      .to('.hip-right', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.hip-left', { rotation: -25, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.hip-left', { rotation: 25, duration: 0.5, ease: 'sine.inOut' }, 0.25)
      .to('.hip-left', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.knee-right', { rotation: 35, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.knee-right', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.25)
      .to('.knee-right', { rotation: 10, duration: 0.25, ease: 'sine.inOut' }, 0.5)
      .to('.knee-right', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.knee-left', { rotation: 10, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.knee-left', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.25)
      .to('.knee-left', { rotation: 35, duration: 0.25, ease: 'sine.inOut' }, 0.5)
      .to('.knee-left', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.shoulder-right', { rotation: -20, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.shoulder-right', { rotation: 20, duration: 0.5, ease: 'sine.inOut' }, 0.25)
      .to('.shoulder-right', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.shoulder-left', { rotation: 20, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.shoulder-left', { rotation: -20, duration: 0.5, ease: 'sine.inOut' }, 0.25)
      .to('.shoulder-left', { rotation: 0, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.elbow-right', { rotation: 25, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.elbow-right', { rotation: 10, duration: 0.25, ease: 'sine.inOut' }, 0.25)
      .to('.elbow-right', { rotation: 25, duration: 0.25, ease: 'sine.inOut' }, 0.5)
      .to('.elbow-right', { rotation: 10, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.elbow-left', { rotation: 10, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.elbow-left', { rotation: 25, duration: 0.25, ease: 'sine.inOut' }, 0.25)
      .to('.elbow-left', { rotation: 10, duration: 0.25, ease: 'sine.inOut' }, 0.5)
      .to('.elbow-left', { rotation: 25, duration: 0.25, ease: 'sine.inOut' }, 0.75)

      .to('.chest, .spine, .neck, .hip-left, .hip-right, .shoulder-left, .shoulder-right', { y: -4, duration: 0.25, ease: 'sine.inOut' }, 0)
      .to('.chest, .spine, .neck, .hip-left, .hip-right, .shoulder-left, .shoulder-right', { y: 0, duration: 0.25, ease: 'sine.inOut' }, 0.25)
      .to('.chest, .spine, .neck, .hip-left, .hip-right, .shoulder-left, .shoulder-right', { y: -4, duration: 0.25, ease: 'sine.inOut' }, 0.5)
      .to('.chest, .spine, .neck, .hip-left, .hip-right, .shoulder-left, .shoulder-right', { y: 0, duration: 0.25, ease: 'sine.inOut' }, 0.75);

    let scrollTimeout;

    function stopWalking() {
      gsap.to(walkCycle, {
        timeScale: 0,
        duration: 0.35,
        onComplete: () => {
          if (!walkCycle.isActive()) walkCycle.pause();
        }
      });

      gsap.to('.hip-right, .hip-left, .shoulder-right, .shoulder-left, .knee-right, .knee-left, .elbow-right, .elbow-left', {
        rotation: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      gsap.to('.chest, .spine, .neck, .hip-left, .hip-right, .shoulder-left, .shoulder-right', {
        y: 0,
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto'
      });
      gsap.to('.visor', {
        attr: { d: 'M -6 -15 L 6 -15' },
        duration: 0.45,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }

    gsap.to('.robo-character-container', {
      x: () => window.innerWidth + 320,
      ease: 'none',
      scrollTrigger: {
        trigger: servicesSection,
        start: 'top top',
        end: () => `+=${servicesTrack.scrollWidth - window.innerWidth}`,
        scrub: true,
        invalidateOnRefresh: true,
        onUpdate: (self) => {
          const velocity = Math.abs(self.getVelocity());
          if (velocity > 15) {
            const speed = Math.min(2.5, Math.max(0.6, velocity * 0.0012));
            gsap.to(walkCycle, { timeScale: speed, duration: 0.1 });
            walkCycle.play();
            gsap.to('.visor', {
              attr: { d: 'M 3 -15 L 11 -15' },
              duration: 0.2,
              overwrite: 'auto'
            });
            clearTimeout(scrollTimeout);
            scrollTimeout = setTimeout(stopWalking, 150);
          }
        }
      }
    });

    stopWalking();
  }

  /* --------------------------------------------------------------------------
     10. Interactive Project Inquiry Form (Email + WhatsApp + Copy Email)
     -------------------------------------------------------------------------- */
  const inquiryForm = document.getElementById('inquiry-form');
  const inquiryFeedback = document.getElementById('inquiry-feedback');
  const inquirySubmitBtn = document.getElementById('inquiry-submit-btn');
  const inquiryWaBtn = document.getElementById('inquiry-wa-btn');
  const inquiryChipsWrap = document.getElementById('inquiry-cat-chips');
  const copyEmailBtn = document.getElementById('copy-email-btn');

  const STUDIO_EMAIL = 'tasaisolitions@gmail.com';
  const STUDIO_WHATSAPP = '94768977754';

  if (copyEmailBtn) {
    copyEmailBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(STUDIO_EMAIL);
        copyEmailBtn.textContent = 'COPIED ✓';
        setTimeout(() => {
          copyEmailBtn.textContent = 'COPY';
        }, 2000);
      } catch {
        window.location.href = `mailto:${STUDIO_EMAIL}`;
      }
    });
  }

  if (inquiryChipsWrap) {
    inquiryChipsWrap.addEventListener('click', (e) => {
      const chip = e.target.closest('.inq-chip');
      if (!chip) return;
      chip.classList.toggle('active');
    });
  }

  function getSelectedInquiryCategories() {
    if (!inquiryChipsWrap) return [];
    return Array.from(inquiryChipsWrap.querySelectorAll('.inq-chip.active')).map(
      (btn) => btn.dataset.value || btn.textContent.trim()
    );
  }

  function showFormFeedback(type, htmlMsg) {
    if (!inquiryFeedback) return;
    inquiryFeedback.className = `form-feedback show is-${type}`;
    inquiryFeedback.innerHTML = htmlMsg;
  }

  function collectInquiryData() {
    const name = (document.getElementById('inq-name')?.value || '').trim();
    const email = (document.getElementById('inq-email')?.value || '').trim();
    const phone = (document.getElementById('inq-phone')?.value || '').trim();
    const scope = (document.getElementById('inq-budget')?.value || '').trim();
    const message = (document.getElementById('inq-message')?.value || '').trim();
    const categories = getSelectedInquiryCategories();
    return { name, email, phone, scope, message, categories };
  }

  function buildInquirySummaryText(data) {
    const cats = data.categories.length ? data.categories.join(', ') : 'General Inquiry';
    return [
      `Hello TAS Studio, I'd like to discuss a project:`,
      ``,
      `Name: ${data.name || 'Not provided'}`,
      `Email: ${data.email || 'Not provided'}`,
      `Phone/WhatsApp: ${data.phone || 'Not provided'}`,
      `Categories: ${cats}`,
      `Project Scope: ${data.scope}`,
      ``,
      `Project Brief:`,
      data.message || '(Please reach out to discuss details)'
    ].join('\n');
  }

  if (inquiryWaBtn) {
    inquiryWaBtn.addEventListener('click', () => {
      const data = collectInquiryData();
      const text = encodeURIComponent(buildInquirySummaryText(data));
      window.open(`https://wa.me/${STUDIO_WHATSAPP}?text=${text}`, '_blank', 'noopener,noreferrer');
      showFormFeedback(
        'success',
        'Opening WhatsApp (+94 76 897 7754) with your project brief pre-filled!'
      );
    });
  }

  if (inquiryForm) {
    inquiryForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const data = collectInquiryData();

      if (!data.name || !data.email || !data.message) {
        showFormFeedback('error', 'Please fill in your name, email address, and project details.');
        return;
      }

      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
        showFormFeedback('error', 'Please enter a valid email address.');
        return;
      }

      const cats = data.categories.length ? data.categories.join(', ') : 'General Inquiry';

      if (inquirySubmitBtn) {
        inquirySubmitBtn.disabled = true;
        inquirySubmitBtn.querySelector('span').textContent = 'SENDING...';
      }

      try {
        const res = await fetch(`https://formsubmit.co/ajax/${STUDIO_EMAIL}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json'
          },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            phone: data.phone || 'Not provided',
            categories: cats,
            scope: data.scope,
            message: data.message,
            _subject: `TAS Portfolio Inquiry — ${data.name} (${cats})`,
            _template: 'table'
          })
        });

        if (res.ok) {
          showFormFeedback(
            'success',
            `Thank you, ${data.name}! Your inquiry has been sent directly to ${STUDIO_EMAIL}. We will reply within 24 hours.`
          );
          inquiryForm.reset();
        } else {
          throw new Error('Direct email gateway unavailable');
        }
      } catch {
        const subject = encodeURIComponent(`TAS Portfolio Inquiry — ${data.name} (${cats})`);
        const body = encodeURIComponent(buildInquirySummaryText(data));
        showFormFeedback(
          'info',
          `Ready to deliver! <a href="mailto:${STUDIO_EMAIL}?subject=${subject}&body=${body}" style="color:#ffffff;text-decoration:underline;">Click here to send via your email app</a> or use the WhatsApp button below.`
        );
      } finally {
        if (inquirySubmitBtn) {
          inquirySubmitBtn.disabled = false;
          inquirySubmitBtn.querySelector('span').textContent = 'SEND INQUIRY';
        }
      }
    });
  }
});
