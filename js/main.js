document.addEventListener('DOMContentLoaded', () => {
  // Render Videos from LocalStorage
  renderFrontendVideos();

  
  // 1. Sticky Navbar
  const navbar = document.querySelector('.navbar');
  if (navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('sticky');
      } else {
        navbar.classList.remove('sticky');
      }
    });
  }

  // 2. Mobile Menu Toggle
  const hamburger = document.querySelector('.hamburger');
  const navLinks = document.querySelector('.nav-links');
  if (hamburger && navLinks) {
    hamburger.addEventListener('click', () => {
      navLinks.classList.toggle('active');
      
      // Animate hamburger to X
      const spans = hamburger.querySelectorAll('span');
      if (navLinks.classList.contains('active')) {
        spans[0].style.transform = 'rotate(45deg) translate(5px, 5px)';
        spans[1].style.opacity = '0';
        spans[2].style.transform = 'rotate(-45deg) translate(5px, -5px)';
      } else {
        spans[0].style.transform = 'none';
        spans[1].style.opacity = '1';
        spans[2].style.transform = 'none';
      }
    });
  }

  // 3. Hero Slider Logic wrapped in function to run after DB load
  function initHeroSlider() {
    const slides = document.querySelectorAll('.hero-slide');
    if (slides.length > 0) {
      let currentSlide = 0;
      slides[0].classList.add('active');
      setInterval(() => {
        slides[currentSlide].classList.remove('active');
        currentSlide = (currentSlide + 1) % slides.length;
        slides[currentSlide].classList.add('active');
        
        const title = document.querySelector('.hero-title');
        if(title) {
          title.style.animation = 'none';
          title.offsetHeight;
          title.style.animation = null; 
        }
      }, 5000);
    }
  }

  // 4. Scroll Reveal Animations
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;
    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };
  
  if (reveals.length > 0) {
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();
  }

  // 5. FAQ Accordion
  const accordionItems = document.querySelectorAll('.accordion-item');
  if (accordionItems.length > 0) {
    accordionItems.forEach(item => {
      const header = item.querySelector('.accordion-header');
      header.addEventListener('click', () => {
        accordionItems.forEach(otherItem => {
          if (otherItem !== item && otherItem.classList.contains('active')) {
            otherItem.classList.remove('active');
          }
        });
        item.classList.toggle('active');
      });
    });
  }

  // 7. Favorite Toggle (Heart Icon) via Event Delegation
  document.addEventListener('click', (e) => {
    if (e.target.classList.contains('fa-heart')) {
        e.preventDefault();
        e.stopPropagation();
        const btn = e.target;
        const parent = btn.parentElement;
        parent.classList.toggle('active');
        if (parent.classList.contains('active')) {
          btn.classList.remove('fa-regular');
          btn.classList.add('fa-solid');
        } else {
          btn.classList.remove('fa-solid');
          btn.classList.add('fa-regular');
        }
    }
  });

  // Function to render videos
  function renderFrontendVideos() {
    if (typeof DB === 'undefined') return;
    
    const videos = DB.getVideos();
    if (videos.length === 0) return;

    // 1. Update Hero Section
    const heroSlider = document.querySelector('.hero-slider');
    const heroContent = document.querySelector('.hero-content');
    if (heroSlider && heroContent && videos.length > 0) {
        heroSlider.innerHTML = '';
        // Use up to 3 videos for the hero slider
        const heroVids = videos.slice(0, 3);
        heroVids.forEach(v => {
            heroSlider.innerHTML += `<div class="hero-slide" style="background-image: url('${v.poster}');"></div>`;
        });
        
        const mainVid = heroVids[0];
        const isFree = mainVid.access === 'Free';
        const badgeHTML = isFree ? `<span class="badge" style="background: #28a745; position: relative; top: 0; right: 0; padding: 2px 8px;">FREE</span>` : `<span class="badge badge-premium" style="position: relative; top: 0; right: 0; padding: 2px 8px;">VIP</span>`;

        heroContent.innerHTML = `
            <div class="badge badge-new" style="position: relative; display: inline-block; top: 0; right: 0; margin-bottom: 15px;">NEW PREMIERE</div>
            <h1 class="hero-title">${mainVid.title}</h1>
            <div class="hero-meta">
                <span><i class="fa-solid fa-star"></i> 4.9</span>
                <span>${mainVid.category}</span>
                ${badgeHTML}
            </div>
            <p class="hero-desc">${mainVid.description || 'Watch now on Dankit Stream.'}</p>
            <div class="hero-buttons">
                <a href="player.html?id=${mainVid.id}" class="btn btn-primary"><i class="fa-solid fa-play"></i> Watch Now</a>
                <a href="#" class="icon-btn" style="width: 46px; height: 46px;"><i class="fa-regular fa-heart"></i></a>
            </div>
        `;
    }

    // Call init hero slider AFTER rendering slides
    initHeroSlider();

    // Helper to generate Card HTML
    const generateCard = (v, showProgress = false) => {
        const isFree = v.access === 'Free';
        const badge = isFree ? `<div class="badge" style="background: #28a745; position: absolute; top: 10px; right: 10px; z-index: 2; padding: 5px 10px; border-radius: 5px; font-size: 0.75rem; font-weight: bold;">FREE</div>` : `<div class="badge badge-premium">VIP</div>`;
        const progress = showProgress ? `<div class="progress-bar"><div class="progress-fill" style="width: ${Math.random()*80 + 10}%;"></div></div>` : '';
        
        return `
            <div class="movie-card" onclick="window.location.href='movie-details.html?id=${v.id}'">
                ${badge}
                <img src="${v.poster}" alt="Movie" class="movie-poster">
                <div class="movie-overlay">
                    <a href="player.html?id=${v.id}" class="play-btn"><i class="fa-solid fa-play"></i></a>
                    <div class="action-buttons">
                        <div class="icon-btn"><i class="fa-regular fa-heart"></i></div>
                        <div class="icon-btn"><i class="fa-solid fa-plus"></i></div>
                    </div>
                </div>
                ${progress}
                <div class="movie-info">
                    <h3>${v.title}</h3>
                    <div class="movie-meta">
                        <span>${v.category}</span>
                        <span class="rating"><i class="fa-solid fa-star"></i> 4.5</span>
                    </div>
                </div>
            </div>
        `;
    };

    // 2. Update Carousel (Continue Watching)
    const carousel = document.querySelector('.movie-carousel');
    if (carousel) {
        carousel.innerHTML = videos.map(v => generateCard(v, true)).join('');
    }

    // 3. Update Grids
    const movieGrids = document.querySelectorAll('.movie-grid');
    movieGrids.forEach(grid => {
        // Only update grids that are not carousels
        if (!grid.classList.contains('movie-carousel')) {
            grid.innerHTML = videos.map(v => generateCard(v, false)).join('');
        }
    });

    // Re-bind search filter
    const sInput = document.getElementById('movieSearch');
    if (sInput) {
        sInput.addEventListener('input', (e) => {
            const term = e.target.value.toLowerCase();
            document.querySelectorAll('.movie-card').forEach(card => {
                const title = card.querySelector('.movie-info h3').textContent.toLowerCase();
                card.style.display = title.includes(term) ? 'block' : 'none';
            });
        });
    }
  }

});
