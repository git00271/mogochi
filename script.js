/* =============================================
   SCRIPT.JS — MOGGOJI INTERACTIVE BEHAVIORS
============================================= */

(function() {
  'use strict';

  /* ========================================
     CURSOR GLOW
  ======================================== */
  const cursorGlow = document.getElementById('cursor-glow');
  let mouseX = -999, mouseY = -999;
  let glowX = -999, glowY = -999;

  document.addEventListener('mousemove', e => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animateCursor() {
    glowX += (mouseX - glowX) * 0.08;
    glowY += (mouseY - glowY) * 0.08;
    if (cursorGlow) {
      cursorGlow.style.left = glowX + 'px';
      cursorGlow.style.top = glowY + 'px';
    }
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  /* ========================================
     NAVIGATION: SCROLL EFFECT
  ======================================== */
  const nav = document.getElementById('nav');
  function onScroll() {
    if (window.scrollY > 60) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true });

  /* ========================================
     MOBILE NAV TOGGLE
  ======================================== */
  const navToggle = document.getElementById('nav-toggle');
  const mobileNav = document.getElementById('mobile-nav');

  if (navToggle && mobileNav) {
    navToggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
      document.body.style.overflow = mobileNav.classList.contains('open') ? 'hidden' : '';
    });

    // Close on link click
    mobileNav.querySelectorAll('.mobile-nav-link').forEach(link => {
      link.addEventListener('click', () => {
        mobileNav.classList.remove('open');
        document.body.style.overflow = '';
      });
    });
  }

  /* ========================================
     SCROLL REVEAL (IntersectionObserver)
  ======================================== */
  const reveals = document.querySelectorAll('.reveal-up, .reveal-left, .reveal-right');
  const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  reveals.forEach(el => revealObserver.observe(el));

  /* ========================================
     MENU TABS
  ======================================== */
  const menuTabs = document.querySelectorAll('.menu-tab');
  const menuFood = document.getElementById('menu-food');
  const menuDrink = document.getElementById('menu-drink');

  menuTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      menuTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const target = tab.dataset.tab;
      if (target === 'food') {
        menuFood.classList.remove('hidden');
        menuDrink.classList.add('hidden');
      } else {
        menuFood.classList.add('hidden');
        menuDrink.classList.remove('hidden');
      }
    });
  });

  /* ========================================
     SMOOTH SCROLL FOR ANCHOR LINKS
  ======================================== */
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', e => {
      const target = document.querySelector(link.getAttribute('href'));
      if (target) {
        e.preventDefault();
        const navH = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h')) || 72;
        const targetTop = target.getBoundingClientRect().top + window.scrollY - navH;
        window.scrollTo({ top: targetTop, behavior: 'smooth' });
      }
    });
  });

  /* ========================================
     PARALLAX: HERO IMAGE
  ======================================== */
  const heroImg = document.querySelector('.hero-img');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrollY = window.scrollY;
      heroImg.style.transform = `scale(1.05) translateY(${scrollY * 0.15}px)`;
    }, { passive: true });
  }

  /* ========================================
     COUNTER ANIMATION (Stats)
  ======================================== */
  function animateValue(el, start, end, duration, suffix) {
    let startTime = null;
    function step(timestamp) {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const value = Math.round(start + (end - start) * eased);
      el.textContent = value.toLocaleString('ko-KR') + suffix;
      if (progress < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  const statsEl = document.querySelector('.hero-stats');
  if (statsEl) {
    const statsObserver = new IntersectionObserver(entries => {
      if (entries[0].isIntersecting) {
        // Animate the stats
        setTimeout(() => {}, 0);
        statsObserver.disconnect();
      }
    }, { threshold: 0.5 });
    statsObserver.observe(statsEl);
  }

  /* ========================================
     GALLERY: TILT EFFECT ON HOVER
  ======================================== */
  document.querySelectorAll('.gallery-item').forEach(item => {
    item.addEventListener('mousemove', e => {
      const rect = item.getBoundingClientRect();
      const cx = rect.left + rect.width / 2;
      const cy = rect.top + rect.height / 2;
      const dx = (e.clientX - cx) / (rect.width / 2);
      const dy = (e.clientY - cy) / (rect.height / 2);
      item.style.transform = `perspective(800px) rotateX(${-dy * 4}deg) rotateY(${dx * 4}deg) scale(1.02)`;
    });
    item.addEventListener('mouseleave', () => {
      item.style.transform = '';
    });
  });

  /* ========================================
     COURSE ITEMS: STAGGER
  ======================================== */
  document.querySelectorAll('.course-item').forEach((item, i) => {
    item.style.setProperty('--i', i + 1);
  });

  /* ========================================
     PAGE LOAD ANIMATION
  ======================================== */
  document.body.style.opacity = '0';
  window.addEventListener('load', () => {
    document.body.style.transition = 'opacity 0.8s ease';
    document.body.style.opacity = '1';
  });

  /* ========================================
     CHINESE CHARACTERS MOUSE PARALLAX
  ======================================== */
  const heroChars = document.querySelectorAll('.hero-char');
  document.addEventListener('mousemove', e => {
    const cx = window.innerWidth / 2;
    const cy = window.innerHeight / 2;
    const dx = (e.clientX - cx) / cx;
    const dy = (e.clientY - cy) / cy;
    heroChars.forEach((char, i) => {
      const depth = (i + 1) * 8;
      char.style.transform = `translate(${dx * depth}px, ${dy * depth}px)`;
    });
  });

  /* ========================================
     NAVER TABS FILTERING
  ======================================== */
  const naverTabs = document.querySelectorAll('.naver-tab');
  const galleryItems = document.querySelectorAll('.gallery-item');

  naverTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      naverTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');

      const filterValue = tab.dataset.filter;

      galleryItems.forEach(item => {
        // Reset display
        item.classList.remove('hidden');

        // Apply filter logic
        if (filterValue !== 'all') {
          if (filterValue === 'video' && !item.classList.contains('video')) {
            item.classList.add('hidden');
          } else if (filterValue === 'food' && !item.classList.contains('food')) {
            item.classList.add('hidden');
          } else if (filterValue === 'exterior' && !item.classList.contains('exterior')) {
            item.classList.add('hidden');
          } else if (filterValue === 'review' && item.classList.contains('video')) {
            // Reviews can be either image or text, let's keep all non-video for reviews
            item.classList.add('hidden');
          }
        }
      });
    });
  });

  /* ========================================
     VISITOR REVIEW QUOTES SLIDER
  ======================================== */
  const quoteCards = document.querySelectorAll('.quote-card');
  const sliderDots = document.querySelectorAll('.slider-dot');
  let currentQuoteIndex = 0;
  let quoteTimer = null;

  function showQuote(index) {
    quoteCards.forEach(c => c.classList.remove('active'));
    sliderDots.forEach(d => d.classList.remove('active'));

    quoteCards[index].classList.add('active');
    sliderDots[index].classList.add('active');
    currentQuoteIndex = index;
  }

  function startQuoteTimer() {
    stopQuoteTimer();
    quoteTimer = setInterval(() => {
      let nextIndex = (currentQuoteIndex + 1) % quoteCards.length;
      showQuote(nextIndex);
    }, 6000);
  }

  function stopQuoteTimer() {
    if (quoteTimer) clearInterval(quoteTimer);
  }

  sliderDots.forEach(dot => {
    dot.addEventListener('click', () => {
      const targetIndex = parseInt(dot.dataset.index);
      showQuote(targetIndex);
      startQuoteTimer();
    });
  });

  if (quoteCards.length > 0) {
    startQuoteTimer();
  }

  /* ========================================
     MEDIA LIGHTBOX MODAL (THEATER MODAL)
  ======================================== */
  const lightboxModal = document.getElementById('lightbox-modal');
  const lightboxClose = document.getElementById('lightbox-close');
  const lightboxMediaContainer = document.getElementById('lightbox-media-container');
  const lightboxAuthor = document.getElementById('lightbox-author');
  const lightboxStars = document.getElementById('lightbox-stars');
  const lightboxText = document.getElementById('lightbox-text');

  galleryItems.forEach(item => {
    item.addEventListener('click', () => {
      const mediaType = item.dataset.mediaType;
      const mediaSrc = item.dataset.mediaSrc;
      const author = item.dataset.author;
      const rating = parseFloat(item.dataset.rating) || 5;
      const reviewText = item.dataset.text;

      // Clear previous media
      lightboxMediaContainer.innerHTML = '';

      if (mediaType === 'video') {
        // Create custom HTML5 video element
        const video = document.createElement('video');
        video.src = mediaSrc;
        video.autoplay = true;
        video.loop = true;
        video.controls = true;
        video.style.outline = 'none';

        // Add a poster or direct fallback if video load fails
        const thumbnailSrc = item.querySelector('img').src;
        video.poster = thumbnailSrc;

        // Visual notice if video fails to load (since user might not have placed the video files yet)
        video.addEventListener('error', () => {
          console.warn(`Video file at ${mediaSrc} not found. Showing thumbnail placeholder.`);
          lightboxMediaContainer.innerHTML = `
            <div style="position:relative; width:100%; height:100%; display:flex; flex-direction:column; align-items:center; justify-content:center; background:#111; padding:2rem; text-align:center;">
              <img src="${thumbnailSrc}" style="position:absolute; inset:0; width:100%; height:100%; object-fit:contain; opacity:0.3; filter:blur(5px);" />
              <div style="position:relative; z-index:1; color:var(--c-text-2);">
                <p style="font-size:1.1rem; margin-bottom:1rem; font-weight:600;">🎬 네이버 등록 동영상 재생 준비 완료</p>
                <p style="font-size:0.85rem; max-width:400px; line-height:1.6; color:var(--c-text-3);">네이버 플레이스에서 다운로드한 동영상 파일을<br><code style="color:var(--c-gold-light); background:rgba(0,0,0,0.5); padding:0.1rem 0.4rem; border-radius:3px;">/images/naver_video1.mp4</code> 이름으로 넣으시면 실제 동영상으로 재생됩니다.</p>
              </div>
            </div>
          `;
        });

        lightboxMediaContainer.appendChild(video);
      } else {
        // Create image element
        const img = document.createElement('img');
        img.src = mediaSrc;
        img.alt = item.querySelector('img').alt;
        lightboxMediaContainer.appendChild(img);
      }

      // Populate review details
      lightboxAuthor.textContent = author;
      lightboxStars.textContent = '⭐'.repeat(Math.round(rating));
      lightboxText.textContent = reviewText;

      // Open Modal
      lightboxModal.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  });

  function closeLightbox() {
    lightboxModal.classList.remove('open');
    document.body.style.overflow = '';
    
    // Stop any playing video by clearing innerHTML after transitions
    setTimeout(() => {
      lightboxMediaContainer.innerHTML = '';
    }, 400);
  }

  if (lightboxClose) {
    lightboxClose.addEventListener('click', closeLightbox);
  }

  if (lightboxModal) {
    // Close when clicking outside the lightbox-content
    lightboxModal.addEventListener('click', e => {
      if (e.target === lightboxModal) {
        closeLightbox();
      }
    });
  }

  console.log('🔥 모꼬지 — 네이버 생생 리뷰 및 동영상 피드 모듈 활성화');

})();
