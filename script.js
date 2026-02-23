document.addEventListener('DOMContentLoaded', () => {

  // ===== HEADER SCROLL EFFECT =====
  const header = document.getElementById('header');
  window.addEventListener('scroll', () => {
    header.classList.toggle('scrolled', window.scrollY > 40);
  });

  // ===== MOBILE NAV =====
  const hamburger = document.getElementById('hamburger');
  const nav = document.getElementById('nav');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('open');
  });

  nav.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      nav.classList.remove('open');
    });
  });

  // ===== MENU FILTERS =====
  const filterBtns = document.querySelectorAll('.filter-btn');
  const menuCards = document.querySelectorAll('.menu-card');

  filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      filterBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filter = btn.dataset.filter;

      menuCards.forEach(card => {
        if (filter === 'all' || card.dataset.category === filter) {
          card.classList.remove('hidden-card');
        } else {
          card.classList.add('hidden-card');
        }
      });
    });
  });

  // ===== REVIEWS CAROUSEL =====
  const reviews = document.querySelectorAll('.review-card');
  const dotsContainer = document.getElementById('carouselDots');
  let currentReview = 0;

  reviews.forEach((_, i) => {
    const dot = document.createElement('button');
    dot.classList.add('carousel-dot');
    if (i === 0) dot.classList.add('active');
    dot.setAttribute('aria-label', `Go to review ${i + 1}`);
    dot.addEventListener('click', () => goToReview(i));
    dotsContainer.appendChild(dot);
  });

  function goToReview(index) {
    reviews[currentReview].classList.remove('active');
    dotsContainer.children[currentReview].classList.remove('active');

    currentReview = (index + reviews.length) % reviews.length;

    reviews[currentReview].classList.add('active');
    dotsContainer.children[currentReview].classList.add('active');
  }

  document.getElementById('prevReview').addEventListener('click', () => {
    goToReview(currentReview - 1);
  });

  document.getElementById('nextReview').addEventListener('click', () => {
    goToReview(currentReview + 1);
  });

  // Auto-rotate reviews
  let autoRotate = setInterval(() => goToReview(currentReview + 1), 5000);

  document.querySelector('.reviews-carousel').addEventListener('mouseenter', () => {
    clearInterval(autoRotate);
  });

  document.querySelector('.reviews-carousel').addEventListener('mouseleave', () => {
    autoRotate = setInterval(() => goToReview(currentReview + 1), 5000);
  });

  // ===== SCROLL ANIMATIONS =====
  const fadeElements = document.querySelectorAll(
    '.menu-card, .about-image-inner, .about-text, .order-card'
  );
  fadeElements.forEach(el => el.classList.add('fade-in'));

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  fadeElements.forEach(el => observer.observe(el));

  // ===== STAT COUNTER ANIMATION =====
  const statNumbers = document.querySelectorAll('.stat-number');
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const el = entry.target;
          const target = parseInt(el.dataset.target, 10);
          animateCounter(el, target);
          statsObserver.unobserve(el);
        }
      });
    },
    { threshold: 0.5 }
  );

  statNumbers.forEach(el => statsObserver.observe(el));

  function animateCounter(el, target) {
    const duration = 2000;
    const step = target / (duration / 16);
    let current = 0;

    function tick() {
      current += step;
      if (current >= target) {
        el.textContent = target.toLocaleString() + (target >= 10000 ? '+' : '');
        return;
      }
      el.textContent = Math.floor(current).toLocaleString();
      requestAnimationFrame(tick);
    }

    tick();
  }

  // ===== ORDER FORM =====
  const orderForm = document.getElementById('orderForm');
  const orderSuccess = document.getElementById('orderSuccess');
  const orderMessage = document.getElementById('orderMessage');

  orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const name = document.getElementById('name').value;
    const bowl = document.getElementById('bowl');
    const bowlName = bowl.options[bowl.selectedIndex].text.split('—')[0].trim();
    const qty = document.getElementById('qty').value;

    orderForm.style.display = 'none';
    orderSuccess.classList.remove('hidden');
    orderMessage.textContent = `Thanks, ${name}! Your ${qty}x ${bowlName} ${
      parseInt(qty) > 1 ? 'are' : 'is'
    } on the way. Prepare your taste buds (and your stomach).`;
  });

});
