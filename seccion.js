/**
 * Queen Bee Website - Session Page JavaScript
 * セッション詳細ページ用スクリプト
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
    
    if (!nav || !navToggle) return;
    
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
      const targetId = this.getAttribute('href');
      
      // Skip if it's just "#" (like the scroll to top button)
      if (targetId === '#') {
        return;
      }
      
      e.preventDefault();
      
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Close navigation menu if open
        document.body.classList.remove('nav-active');
        
        // Calculate offset for fixed header
        const headerHeight = document.querySelector('.header').offsetHeight;
        const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
        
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
  
  if (scrollTopBtn) {
    // Show/hide scroll to top button based on scroll position
    window.addEventListener('scroll', () => {
      if (window.pageYOffset > 300) {
        scrollTopBtn.classList.add('visible');
      } else {
        scrollTopBtn.classList.remove('visible');
      }
      
      // Optional: Change header style on scroll
      const header = document.querySelector('.header');
      if (header) {
        if (window.pageYOffset > 50) {
          header.style.padding = '15px 40px';
          header.style.boxShadow = '0 2px 15px rgba(0,0,0,0.1)';
        } else {
          header.style.padding = '20px 40px';
          header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.05)';
        }
      }
    });
  }
  
  // Scroll to top function
  function scrollToTop() {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  }
  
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
  // Step Items Animation Enhancement
  // ==========================================
  // Add hover effect to step items
  const stepItems = document.querySelectorAll('.step-item');
  stepItems.forEach((item, index) => {
    // Add stagger delay to animation
    item.style.transitionDelay = `${index * 0.1}s`;
  });
  
  // ==========================================
  // Recommendation List Animation
  // ==========================================
  const recommendationItems = document.querySelectorAll('.recommendation-list li');
  recommendationItems.forEach((item, index) => {
    // Add stagger delay to animation
    item.style.transitionDelay = `${index * 0.05}s`;
  });
  
  // ==========================================
  // External Links - Open in New Tab
  // ==========================================
  document.querySelectorAll('a[href^="http"]').forEach(link => {
    // Skip if it already has target="_blank"
    if (!link.getAttribute('target')) {
      link.setAttribute('target', '_blank');
      link.setAttribute('rel', 'noopener noreferrer');
    }
  });
  
  // ==========================================
  // Application Button Click Tracking (Optional)
  // ==========================================
  const applicationBtn = document.querySelector('.btn-application');
  if (applicationBtn) {
    applicationBtn.addEventListener('click', function(e) {
      // You can add analytics tracking here
      console.log('Application button clicked');
      
      // Optional: Show a confirmation message
      // Uncomment if you want to add confirmation
      // const confirmed = confirm('申し込みフォームに移動します。よろしいですか？');
      // if (!confirmed) {
      //   e.preventDefault();
      // }
    });
  }
  
  // ==========================================
  // Image Lazy Loading Enhancement
  // ==========================================
  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          
          // Add loaded class for fade-in effect
          img.classList.add('loaded');
          
          // If image has data-src attribute, load it
          if (img.dataset.src) {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
          }
          
          imageObserver.unobserve(img);
        }
      });
    });
    
    // Observe all images
    document.querySelectorAll('img').forEach(img => {
      imageObserver.observe(img);
    });
  }
  
  // ==========================================
  // Smooth Section Transitions
  // ==========================================
  // Add class when section becomes visible
  const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('section-visible');
      }
    });
  }, {
    threshold: 0.2
  });
  
  document.querySelectorAll('.section').forEach(section => {
    sectionObserver.observe(section);
  });
  
  // ==========================================
  // Prevent FOUC (Flash of Unstyled Content)
  // ==========================================
  window.addEventListener('load', () => {
    document.body.classList.add('loaded');
  });
  
  // ==========================================
  // Page Navigation from Top Page
  // ==========================================
  // Handle navigation from top.html with hash
  window.addEventListener('DOMContentLoaded', () => {
    // Check if there's a hash in the URL
    if (window.location.hash) {
      const targetId = window.location.hash;
      const targetElement = document.querySelector(targetId);
      
      if (targetElement) {
        // Wait a bit for page to fully load, then scroll
        setTimeout(() => {
          const headerHeight = document.querySelector('.header').offsetHeight;
          const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerHeight - 20;
          
          window.scrollTo({
            top: targetPosition,
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });
  
  // ==========================================
  // Performance Optimization
  // ==========================================
  // Debounce function for scroll events
  function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
      const later = () => {
        clearTimeout(timeout);
        func(...args);
      };
      clearTimeout(timeout);
      timeout = setTimeout(later, wait);
    };
  }
  
  // Apply debounce to scroll handler
  const debouncedScroll = debounce(() => {
    // Additional scroll-based logic can be added here
  }, 100);
  
  window.addEventListener('scroll', debouncedScroll);
  
  // ==========================================
  // Console Message
  // ==========================================
  console.log('%c👑 Queen Bee - Session Page', 'font-size: 20px; color: #d4a574; font-weight: bold;');
  console.log('%c✨ はじめてのセッション', 'font-size: 14px; color: #666;');