/* ──────────────────────────────────────────────────────────────────────────
   CodeStudio — Core Engine
   Premium Interactions, Lenis, GSAP, Three.js Particles, Testimonial Carousel
   ────────────────────────────────────────────────────────────────────────── */

document.addEventListener('DOMContentLoaded', () => {
  
  // ─── Project Data for Detailed Popup Modal ───
  const projectData = {
    'proj-finflow': {
      title: 'FinFlow',
      category: 'Fintech Platform',
      image: 'assets/finflow_mockup.png',
      desc: 'FinFlow is an enterprise-grade financial management platform designed for modern businesses. It integrates real-time payment processing, AI-powered cash flow forecasting, multi-currency wallets, and compliance reporting into one unified interface. The system automates routine bookkeeping and alerts administrators of anomalies using custom machine learning models.',
      client: 'FinFlow Inc.',
      timeline: '6 Months',
      role: 'Full Stack Dev & UI/UX',
      tech: 'React, Next.js, Node.js, TensorFlow, PostgreSQL'
    },
    'proj-foodiex': {
      title: 'FoodieX',
      category: 'Food Delivery App',
      image: 'assets/foodiex_mockup.png',
      desc: 'FoodieX is a high-end food delivery app offering ultra-fast delivery and tailored culinary discovery. The solution consists of a customer iOS/Android app, a driver dispatcher app, and an interactive vendor management dashboard. By leveraging real-time geographic routing algorithms, delivery times were optimized by 28%.',
      client: 'FoodieX Group',
      timeline: '4 Months',
      role: 'Mobile Dev & Branding',
      tech: 'Flutter, Firebase, Node.js, Google Maps API'
    },
    'proj-healthsync': {
      title: 'HealthSync',
      category: 'Healthcare Dashboard',
      image: 'assets/healthsync_mockup.png',
      desc: 'HealthSync is an interactive dashboard tailored for healthcare administrators and clinical practitioners. It merges patient intake tracking, appointment scheduling, automated insurance verification, and ML-assisted diagnostics. The platform complies fully with HIPAA security standards.',
      client: 'HealthSync Networks',
      timeline: '8 Months',
      role: 'Enterprise Software Dev',
      tech: 'Vue.js, Python, Django, AWS, HIPAA Compliance'
    },
    'proj-autoflow': {
      title: 'AutoFlow',
      category: 'Business Automation',
      image: 'assets/autoflow_mockup.png',
      desc: 'AutoFlow is a powerful business orchestration tool that connects internal database records with external SaaS systems to eliminate manual task overhead. It provides a visual drag-and-drop workflow designer, dynamic form generation, custom reporting tools, and direct ERP/CRM synchronizations.',
      client: 'AutoFlow Corp',
      timeline: '5 Months',
      role: 'System Architecture',
      tech: 'Angular, Go, Kubernetes, RabbitMQ, MongoDB'
    },
    'proj-shopverse': {
      title: 'ShopVerse',
      category: 'E-commerce Platform',
      image: 'assets/shopverse_mockup.png',
      desc: 'ShopVerse is a headless commerce system crafted for luxury retail brands. It features instantaneous page load times, custom product configurators, personal shopping recommendation widgets powered by collaborative filtering algorithms, and robust inventory integration across multiple regional warehouses.',
      client: 'ShopVerse Retail',
      timeline: '7 Months',
      role: 'Headless Architecture & UX',
      tech: 'React, Shopify Storefront API, GraphQL, Node.js'
    }
  };

  // Register GSAP plugins
  gsap.registerPlugin(ScrollTrigger, TextPlugin);

  // Initialize Lenis Smooth Scroll
  const lenis = new Lenis({
    duration: 1.2,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: true,
    orientation: 'vertical',
    gestureOrientation: 'vertical'
  });

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);

  // Sync ScrollTrigger with Lenis
  lenis.on('scroll', ScrollTrigger.update);
  gsap.ticker.add((time) => {
    lenis.raf(time * 1000);
  });
  gsap.ticker.lagSmoothing(0);


  // ─── Custom Premium Cursor Interactions ───
  const cursor = document.getElementById('cursor');
  const follower = document.getElementById('cursor-follower');

  let mouseX = 0, mouseY = 0;
  let cursorX = 0, cursorY = 0;
  let followerX = 0, followerY = 0;

  window.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // Smooth lag logic for cursor follower
  function updateCursor() {
    // Quick follow for dot
    cursorX += (mouseX - cursorX) * 0.25;
    cursorY += (mouseY - cursorY) * 0.25;
    cursor.style.left = `${cursorX}px`;
    cursor.style.top = `${cursorY}px`;

    // Slow lag follow for outer circle
    followerX += (mouseX - followerX) * 0.12;
    followerY += (mouseY - followerY) * 0.12;
    follower.style.left = `${followerX}px`;
    follower.style.top = `${followerY}px`;

    requestAnimationFrame(updateCursor);
  }
  updateCursor();

  // Highlight links/buttons on hover
  const interactiveElements = document.querySelectorAll('a, button, .portfolio-card, .filter-btn, select, input, textarea');
  interactiveElements.forEach((el) => {
    el.addEventListener('mouseenter', () => {
      document.body.classList.add('hover-link');
    });
    el.addEventListener('mouseleave', () => {
      document.body.classList.remove('hover-link');
    });
  });


  // ─── Page Loader Animation ───
  const loader = document.getElementById('loader');
  const loaderFill = document.getElementById('loader-fill');
  const loaderText = document.getElementById('loader-text');
  
  let loadProgress = 0;
  const progressInterval = setInterval(() => {
    loadProgress += Math.floor(Math.random() * 15) + 5;
    if (loadProgress >= 100) {
      loadProgress = 100;
      clearInterval(progressInterval);
      
      // Animate loader away
      const tl = gsap.timeline({
        onComplete: () => {
          loader.style.display = 'none';
          // Enable lenis scroll
          lenis.start();
          // Trigger Hero entry animations
          startHeroAnimations();
        }
      });

      tl.to(loaderText, { opacity: 0, duration: 0.3 })
        .to(loaderFill.parentElement, { opacity: 0, duration: 0.3 }, "-=0.2")
        .to('.loader-logo', { scale: 0.9, opacity: 0, duration: 0.5, y: -20, ease: 'power2.inOut' })
        .to(loader, { clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)', duration: 1, ease: 'power4.inOut' });
    }
    loaderFill.style.width = `${loadProgress}%`;
  }, 120);

  // Disable scroll while loading
  lenis.stop();


  // ─── Navigation State ───
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  });


  // ─── Mobile Menu Hamburger ───
  const hamburger = document.getElementById('nav-hamburger');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    
    if (mobileMenu.classList.contains('active')) {
      lenis.stop();
    } else {
      lenis.start();
    }
  });

  mobileLinks.forEach(link => {
    link.addEventListener('click', () => {
      hamburger.classList.remove('active');
      mobileMenu.classList.remove('active');
      lenis.start();
    });
  });


  // ─── Three.js Floating 3D Particles Background ───
  function initThreeBg() {
    const canvas = document.getElementById('hero-canvas');
    if (!canvas) return;

    const renderer = new THREE.WebGLRenderer({ canvas: canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 100);
    camera.position.z = 20;

    // Build interconnected particle node system
    const count = 45;
    const geometry = new THREE.BufferGeometry();
    const positions = new Float32Array(count * 3);
    const velocities = [];

    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 35;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 10;

      velocities.push({
        x: (Math.random() - 0.5) * 0.015,
        y: (Math.random() - 0.5) * 0.015,
        z: (Math.random() - 0.5) * 0.015
      });
    }

    geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

    // Particle Texture creation dynamically
    const material = new THREE.PointsMaterial({
      color: 0xB89B72, // Muted gold
      size: 0.35,
      transparent: true,
      opacity: 0.5,
      sizeAttenuation: true
    });

    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Create lines to connect close particles
    const lineMaterial = new THREE.LineBasicMaterial({
      color: 0xE8DDCF, // Soft beige
      transparent: true,
      opacity: 0.15
    });

    let lineSegments;

    function updateLines() {
      if (lineSegments) scene.remove(lineSegments);

      const activePos = geometry.attributes.position.array;
      const linePositions = [];

      for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
          const dx = activePos[i * 3] - activePos[j * 3];
          const dy = activePos[i * 3 + 1] - activePos[j * 3 + 1];
          const dz = activePos[i * 3 + 2] - activePos[j * 3 + 2];
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);

          // Connect if particles are close
          if (dist < 6.5) {
            linePositions.push(
              activePos[i * 3], activePos[i * 3 + 1], activePos[i * 3 + 2],
              activePos[j * 3], activePos[j * 3 + 1], activePos[j * 3 + 2]
            );
          }
        }
      }

      const lineGeometry = new THREE.BufferGeometry();
      lineGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
      lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
      scene.add(lineSegments);
    }

    // Mouse responsiveness
    let targetX = 0, targetY = 0;
    window.addEventListener('mousemove', (e) => {
      targetX = (e.clientX - window.innerWidth / 2) * 0.005;
      targetY = (e.clientY - window.innerHeight / 2) * 0.005;
    });

    function animate() {
      const array = geometry.attributes.position.array;

      for (let i = 0; i < count; i++) {
        array[i * 3] += velocities[i].x;
        array[i * 3 + 1] += velocities[i].y;
        array[i * 3 + 2] += velocities[i].z;

        // Bounce off bounds
        if (Math.abs(array[i * 3]) > 18) velocities[i].x *= -1;
        if (Math.abs(array[i * 3 + 1]) > 11) velocities[i].y *= -1;
        if (Math.abs(array[i * 3 + 2]) > 6) velocities[i].z *= -1;
      }

      geometry.attributes.position.needsUpdate = true;
      updateLines();

      // Smoothly parallax camera based on mouse movement
      camera.position.x += (targetX - camera.position.x) * 0.05;
      camera.position.y += (-targetY - camera.position.y) * 0.05;
      camera.lookAt(scene.position);

      renderer.render(scene, camera);
      requestAnimationFrame(animate);
    }

    function handleResize() {
      camera.aspect = window.innerWidth / window.innerHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(window.innerWidth, window.innerHeight);
    }

    window.addEventListener('resize', handleResize);
    handleResize();
    animate();
  }

  // Fire up Three.js background
  initThreeBg();


  // ─── Hero Cinematic Entry Animations ───
  function startHeroAnimations() {
    gsap.set('.reveal-line', { overflow: 'hidden' });
    
    // Create animated lines inside reveal-line containers
    document.querySelectorAll('.reveal-line').forEach(line => {
      const text = line.innerHTML;
      line.innerHTML = `<span class="line-inner" style="display: inline-block; transform: translateY(110%);">${text}</span>`;
    });

    const heroTl = gsap.timeline();

    heroTl.to('#nav', { opacity: 1, duration: 1, y: 0, ease: 'power3.out' })
      .to('.line-inner', {
        translateY: '0%',
        duration: 1.4,
        ease: 'power4.out',
        stagger: 0.15
      }, "-=0.8")
      .to('.reveal-up', {
        opacity: 1,
        y: 0,
        duration: 1.2,
        ease: 'power3.out',
        stagger: 0.15
      }, "-=1.0")
      .from('.hero-canvas', {
        opacity: 0,
        duration: 2,
        ease: 'power2.out'
      }, "-=1.5");
  }

  // Pre-set scroll reveal states
  gsap.set('#nav', { opacity: 0 });
  gsap.set('.reveal-up', { opacity: 0, y: 40 });


  // ─── Scroll-Linked Animations (GSAP & ScrollTrigger) ───
  const scrollReveals = document.querySelectorAll('section .reveal-up');
  scrollReveals.forEach((el) => {
    const delay = el.getAttribute('data-delay') ? parseFloat(el.getAttribute('data-delay')) / 1000 : 0;
    
    gsap.to(el, {
      scrollTrigger: {
        trigger: el,
        start: 'top 85%',
        toggleActions: 'play none none none'
      },
      opacity: 1,
      y: 0,
      duration: 1.2,
      delay: delay,
      ease: 'power3.out'
    });
  });

  // Parallax background scroll effects on Hero floating shapes
  gsap.to('.hero-shape-1', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    },
    y: -120
  });

  gsap.to('.hero-shape-2', {
    scrollTrigger: {
      trigger: '#hero',
      start: 'top top',
      end: 'bottom top',
      scrub: true
    },
    y: 150
  });


  // ─── Portfolio Sorting / Filtering System ───
  const filterButtons = document.querySelectorAll('.filter-btn');
  const portfolioCards = document.querySelectorAll('.portfolio-card');

  filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
      // Toggle active button styling
      filterButtons.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterVal = btn.getAttribute('data-filter');

      // Animating transition matching selection
      gsap.to('.portfolio-grid', {
        opacity: 0,
        y: 15,
        duration: 0.3,
        onComplete: () => {
          portfolioCards.forEach(card => {
            const category = card.getAttribute('data-category');
            if (filterVal === 'all' || category === filterVal) {
              card.style.display = 'block';
            } else {
              card.style.display = 'none';
            }
          });
          
          gsap.to('.portfolio-grid', {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: 'power3.out'
          });
          
          ScrollTrigger.refresh();
        }
      });
    });
  });


  // ─── Testimonials Carousel Logic ───
  const track = document.getElementById('testimonials-track');
  const cards = document.querySelectorAll('.testimonial-card');
  const prevBtn = document.getElementById('carousel-prev');
  const nextBtn = document.getElementById('carousel-next');
  const dotsContainer = document.getElementById('carousel-dots');
  
  let currentIndex = 0;
  const cardCount = cards.length;

  // Clear pre-defined placeholder dots & build dynamic ones
  dotsContainer.innerHTML = '';
  for (let i = 0; i < cardCount; i++) {
    const dot = document.createElement('span');
    dot.className = `carousel-dot ${i === 0 ? 'active' : ''}`;
    dot.addEventListener('click', () => gotoSlide(i));
    dotsContainer.appendChild(dot);
  }
  const dots = document.querySelectorAll('.carousel-dot');

  function updateCarousel() {
    gsap.to(track, {
      transform: `translateX(-${currentIndex * 100}%)`,
      duration: 0.8,
      ease: 'power3.inOut'
    });

    dots.forEach((dot, index) => {
      if (index === currentIndex) {
        dot.classList.add('active');
      } else {
        dot.classList.remove('active');
      }
    });
  }

  function gotoSlide(index) {
    currentIndex = index;
    updateCarousel();
  }

  nextBtn.addEventListener('click', () => {
    currentIndex = (currentIndex + 1) % cardCount;
    updateCarousel();
  });

  prevBtn.addEventListener('click', () => {
    currentIndex = (currentIndex - 1 + cardCount) % cardCount;
    updateCarousel();
  });


  // ─── Why Choose Us Counter Animations ───
  const counters = document.querySelectorAll('.metric-big');
  counters.forEach(counter => {
    const targetVal = parseFloat(counter.getAttribute('data-target'));
    if (isNaN(targetVal)) return;

    ScrollTrigger.create({
      trigger: counter,
      start: 'top 85%',
      onEnter: () => {
        let countObj = { val: 0 };
        gsap.to(countObj, {
          val: targetVal,
          duration: 2.2,
          ease: 'power2.out',
          onUpdate: () => {
            counter.innerText = Math.floor(countObj.val);
          }
        });
      }
    });
  });


  // ─── Dynamic Project Popup Overlay ───
  // Add modal container to body dynamically
  const popupOverlay = document.createElement('div');
  popupOverlay.className = 'portfolio-popup-overlay';
  popupOverlay.innerHTML = `
    <div class="portfolio-popup">
      <button class="popup-close-btn" aria-label="Close details">×</button>
      <div class="popup-image">
        <img src="" alt="" id="popup-img-el" />
      </div>
      <div class="popup-content">
        <span class="popup-tag" id="popup-tag-el">Category</span>
        <h3 class="popup-title" id="popup-title-el">Project Title</h3>
        <div class="popup-grid">
          <div class="popup-left">
            <p class="popup-desc" id="popup-desc-el">Detailed description of the project goes here...</p>
          </div>
          <div class="popup-right">
            <div class="popup-details">
              <div class="detail-item">
                <h5>Client</h5>
                <p id="popup-client-el">Client Name</p>
              </div>
              <div class="detail-item">
                <h5>Timeline</h5>
                <p id="popup-timeline-el">Duration</p>
              </div>
              <div class="detail-item">
                <h5>Our Role</h5>
                <p id="popup-role-el">Agency Roles</p>
              </div>
              <div class="detail-item">
                <h5>Technologies</h5>
                <p id="popup-tech-el">Tech Stack</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(popupOverlay);

  const popupClose = popupOverlay.querySelector('.popup-close-btn');

  // Trigger popup show on card click
  portfolioCards.forEach(card => {
    card.addEventListener('click', () => {
      const id = card.id;
      const data = projectData[id];
      if (!data) return;

      // Populate details
      document.getElementById('popup-img-el').src = data.image;
      document.getElementById('popup-img-el').alt = data.title;
      document.getElementById('popup-tag-el').innerText = data.category;
      document.getElementById('popup-title-el').innerText = data.title;
      document.getElementById('popup-desc-el').innerText = data.desc;
      document.getElementById('popup-client-el').innerText = data.client;
      document.getElementById('popup-timeline-el').innerText = data.timeline;
      document.getElementById('popup-role-el').innerText = data.role;
      document.getElementById('popup-tech-el').innerText = data.tech;

      // Show Popup Modal
      popupOverlay.classList.add('active');
      lenis.stop(); // Freeze smooth scrolling
    });
  });

  // Hide popup on clicking close button or outside
  const closePopup = () => {
    popupOverlay.classList.remove('active');
    lenis.start();
  };
  popupClose.addEventListener('click', closePopup);
  popupOverlay.addEventListener('click', (e) => {
    if (e.target === popupOverlay) closePopup();
  });
  window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && popupOverlay.classList.contains('active')) closePopup();
  });


  // ─── Magnetic Hover Effects on Luxury Buttons ───
  const magneticButtons = document.querySelectorAll('.magnetic-btn');
  magneticButtons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      // Magnetic pull motion
      gsap.to(btn, {
        x: x * 0.35,
        y: y * 0.35,
        duration: 0.3,
        ease: 'power2.out'
      });
      
      // Secondary pull on inner text
      const innerText = btn.querySelector('.btn-text, span');
      if (innerText) {
        gsap.to(innerText, {
          x: x * 0.15,
          y: y * 0.15,
          duration: 0.3,
          ease: 'power2.out'
        });
      }
    });

    btn.addEventListener('mouseleave', () => {
      // Snap back smoothly
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.6,
        ease: 'elastic.out(1, 0.3)'
      });

      const innerText = btn.querySelector('.btn-text, span');
      if (innerText) {
        gsap.to(innerText, {
          x: 0,
          y: 0,
          duration: 0.6,
          ease: 'elastic.out(1, 0.3)'
        });
      }
    });
  });


  // ─── Contact Form Mock Submission Handling ───
  const form = document.getElementById('contact-form');
  const submitBtn = document.getElementById('form-submit');
  const submitText = submitBtn.querySelector('.submit-text');
  const submitIcon = submitBtn.querySelector('.submit-icon');
  const submitLoader = document.getElementById('submit-loader');
  const successMessage = document.getElementById('form-success');

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Trigger basic validation checks
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }

    // Enter submit loader visual state
    submitBtn.style.pointerEvents = 'none';
    submitText.style.opacity = '0';
    submitIcon.style.opacity = '0';
    submitLoader.style.display = 'block';

    // Simulate Server API Request latency
    setTimeout(() => {
      // Complete mock submit
      submitLoader.style.display = 'none';
      
      gsap.to(submitBtn, {
        height: '0px',
        opacity: 0,
        y: 10,
        duration: 0.4,
        onComplete: () => {
          submitBtn.style.display = 'none';
          successMessage.style.display = 'flex';
          gsap.fromTo(successMessage, { opacity: 0, y: 15 }, { opacity: 1, y: 0, duration: 0.5 });
        }
      });

      // Clear Form Fields
      form.reset();
    }, 2000);
  });
});
