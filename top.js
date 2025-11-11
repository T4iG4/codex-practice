/**
 * Queen Bee Website JavaScript
 * Main functionality for top page
 */

// ==========================================
// Navigation Toggle
// ==========================================
function toggleNav() {
    document.body.classList.toggle('nav-active');
  }
  
  // Close navigation when clicking outside
  document.addEventListener('click', function(event) {
    const nav = document.querySelector('.header__navigation');
    const navToggle = document.querySelector('.nav-toggle');
    const isClickInsideNav = nav.contains(event.target);
    const isClickOnToggle = navToggle.contains(event.target);
    
    if (!isClickInsideNav && !isClickOnToggle && document.body.classList.contains('nav-active')) {
      document.body.classList.remove('nav-active');
    }
  });
  
  // ==========================================
  // Smooth Scroll for Anchor Links
  // ==========================================
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      
      const targetId = this.getAttribute('href');
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Close navigation menu if open
        document.body.classList.remove('nav-active');
        
        // Calculate offset for fixed header
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight;
        
        // Smooth scroll to target
        window.scrollTo({
          top: targetPosition,
          behavior: 'smooth'
        });
      }
    });
  });
  
  // ==========================================
  // Scroll Animation (Fade In)
  // ==========================================
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        // Unobserve after animation to improve performance
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // Observe all elements with fade-in class
  document.querySelectorAll('.fade-in').forEach(el => {
    observer.observe(el);
  });
  
  // ==========================================
  // Scroll to Top Button
  // ==========================================
  const scrollTopBtn = document.querySelector('.scroll-top');
  
  // Show/hide scroll to top button based on scroll position
  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
    
    // Optional: Change header style on scroll
    const header = document.querySelector('.header');
    if (window.pageYOffset > 50) {
      header.style.padding = '15px 40px';
      header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
    } else {
      header.style.padding = '20px 40px';
      header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
    }
  });
  
  // Scroll to top function
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  
  // ==========================================
  // Form Validation (Optional Enhancement)
  // ==========================================
  const inquiryForm = document.querySelector('.inquiry-form');
  
  if (inquiryForm) {
    inquiryForm.addEventListener('submit', function(e) {
      e.preventDefault();
      
      // Get form values
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();
      
      // Basic validation
      if (!name || !email || !message) {
        alert('必須項目をすべて入力してください。');
        return;
      }
      
      // Email validation
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(email)) {
        alert('有効なメールアドレスを入力してください。');
        return;
      }
      
      // Message length validation
      if (message.length > 1000) {
        alert('お問い合わせ内容は1000文字以内で入力してください。');
        return;
      }
      
      // If validation passes, submit the form
      // Uncomment the line below to actually submit
      // this.submit();
      
      alert('お問い合わせを送信しました。ありがとうございます！');
    });
  }
  
  // ==========================================
  // Lazy Loading Images (Optional Enhancement)
  // ==========================================
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
            imageObserver.unobserve(img);
          }
        }
      });
    });
    
    // Observe all images with data-src attribute
    document.querySelectorAll('img[data-src]').forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  // ==========================================
  // Prevent FOUC (Flash of Unstyled Content)
  // ==========================================
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });
  
  // ==========================================
  // Mobile Menu Enhancement
  // ==========================================
  // Close menu when pressing Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape' && document.body.classList.contains('nav-active')) {
      document.body.classList.remove('nav-active');
    }
  });
  
  // ==========================================
  // Console Message (Optional)
  // ==========================================
  console.log('%c👑 Queen Bee Website', 'font-size: 20px; color: #d4a574; font-weight: bold;');
  console.log('%cDeveloped with ❤️', 'font-size: 12px; color: #666;');