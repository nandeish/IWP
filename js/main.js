// Enhanced JavaScript with comprehensive animations and transitions

// User authentication and session management
let currentUser = null;
let userRole = null;

// User roles and permissions
const ROLES = {
  STUDENT: 'student',
  FACULTY: 'faculty',
  ADMIN: 'admin',
  GUEST: 'guest'
};

// --- Role-based permissions update ---
const PERMISSIONS = {
  [ROLES.GUEST]: ['view_home', 'view_academics'],
  [ROLES.STUDENT]: ['view_home', 'view_academics', 'view_faculty_directory', 'view_profile'],
  [ROLES.FACULTY]: ['view_home', 'view_academics', 'view_student_directory', 'view_faculty_directory', 'manage_attendance', 'view_analytics', 'view_profile'],
  [ROLES.ADMIN]: ['view_home', 'view_academics', 'view_student_directory', 'view_faculty_directory', 'manage_users', 'manage_system', 'view_analytics', 'view_profile'],
};

// Sample user database (in real app, this would be server-side)
const USERS = {
  'student@college.edu': { password: 'student123', role: ROLES.STUDENT, name: 'Aakash Kumar', id: 'STU001' },
  'faculty@college.edu': { password: 'faculty123', role: ROLES.FACULTY, name: 'Dr. Faculty Member', id: 'FAC001' },
  'admin@college.edu': { password: 'admin123', role: ROLES.ADMIN, name: 'Admin User', id: 'ADM001' }
};

// Enhanced Animation System
class AnimationManager {
  constructor() {
    this.animatedElements = new Set();
    this.intersectionObserver = null;
    this.scrollObserver = null;
    this.init();
  }

  init() {
    this.setupIntersectionObserver();
    this.setupScrollObserver();
    this.setupParallaxEffects();
    this.setupTypingEffects();
    this.setupCounterAnimations();
    this.setupProgressBars();
    this.setupHoverEffects();
    this.setupLoadingAnimations();
  }

  setupIntersectionObserver() {
    this.intersectionObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.animateElement(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: '0px 0px -50px 0px'
    });

    // Observe all elements with animation classes
    const animatedElements = document.querySelectorAll('.scroll-animate, .fade-in, .slide-in, .scale-in');
    animatedElements.forEach(el => {
      this.intersectionObserver.observe(el);
    });
  }

  setupScrollObserver() {
    let ticking = false;
    
    const updateScrollAnimations = () => {
      const scrolled = window.pageYOffset;
      const parallaxElements = document.querySelectorAll('.parallax');
      
      parallaxElements.forEach(el => {
        const speed = el.dataset.speed || 0.5;
        const yPos = -(scrolled * speed);
        el.style.transform = `translateY(${yPos}px)`;
      });

      // Update scroll progress
      const scrollProgress = (scrolled / (document.documentElement.scrollHeight - window.innerHeight)) * 100;
      const progressBar = document.querySelector('.scroll-progress');
      if (progressBar) {
        progressBar.style.width = `${scrollProgress}%`;
      }

      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateScrollAnimations);
        ticking = true;
      }
    });
  }

  setupParallaxEffects() {
    const parallaxElements = document.querySelectorAll('[data-parallax]');
    parallaxElements.forEach(el => {
      el.classList.add('parallax');
      el.dataset.speed = el.dataset.parallax || 0.5;
    });
  }

  setupTypingEffects() {
    const typingElements = document.querySelectorAll('.typing-effect');
    typingElements.forEach(el => {
      const text = el.textContent;
      el.textContent = '';
      el.style.borderRight = '2px solid #87CEEB';
      
      let i = 0;
      const typeWriter = () => {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
          setTimeout(typeWriter, 50);
        } else {
          el.style.borderRight = 'none';
        }
      };
      
      // Start typing when element comes into view
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            typeWriter();
            observer.unobserve(entry.target);
          }
        });
      });
      
      observer.observe(el);
    });
  }

  setupCounterAnimations() {
    const counters = document.querySelectorAll('.counter');
    counters.forEach(counter => {
      const target = parseInt(counter.dataset.target);
      const duration = parseInt(counter.dataset.duration) || 2000;
      const increment = target / (duration / 16);
      let current = 0;
      
      const updateCounter = () => {
        current += increment;
        if (current < target) {
          counter.textContent = Math.floor(current);
          requestAnimationFrame(updateCounter);
        } else {
          counter.textContent = target;
        }
      };
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            updateCounter();
            observer.unobserve(entry.target);
          }
        });
      });
      
      observer.observe(counter);
    });
  }

  setupProgressBars() {
    const progressBars = document.querySelectorAll('.progress-bar');
    progressBars.forEach(bar => {
      const fill = bar.querySelector('.progress-fill');
      const percentage = bar.dataset.percentage || 0;
      
      const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            fill.style.width = `${percentage}%`;
            observer.unobserve(entry.target);
          }
        });
      });
      
      observer.observe(bar);
    });
  }

  setupHoverEffects() {
    // Enhanced hover effects for cards
    const cards = document.querySelectorAll('.card, .programme-card, .feature-card, .stat-item');
    cards.forEach(card => {
      card.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-10px) scale(1.02)';
        this.style.boxShadow = '0 20px 40px rgba(29, 66, 138, 0.15)';
      });
      
      card.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 8px 25px rgba(29, 66, 138, 0.1)';
      });
    });

    // Enhanced hover effects for buttons
    const buttons = document.querySelectorAll('.btn, .cta-button, .action-btn');
    buttons.forEach(button => {
      button.addEventListener('mouseenter', function() {
        this.style.transform = 'translateY(-3px) scale(1.05)';
        this.style.boxShadow = '0 10px 25px rgba(29, 66, 138, 0.3)';
      });
      
      button.addEventListener('mouseleave', function() {
        this.style.transform = 'translateY(0) scale(1)';
        this.style.boxShadow = '0 4px 15px rgba(29, 66, 138, 0.2)';
      });
    });
  }

  setupLoadingAnimations() {
    // Add loading animations for images
    const images = document.querySelectorAll('img');
    images.forEach(img => {
      img.addEventListener('load', function() {
        this.classList.add('loaded');
        this.style.animation = 'fadeIn 0.5s ease-out';
      });
      
      if (img.complete) {
        img.classList.add('loaded');
      }
    });

    // Add skeleton loading for content
    const skeletonElements = document.querySelectorAll('.skeleton');
    skeletonElements.forEach(el => {
      el.style.animation = 'shimmer 1.5s infinite';
    });
  }

  animateElement(element) {
    if (this.animatedElements.has(element)) return;
    
    this.animatedElements.add(element);
    
    const animationType = element.dataset.animation || 'fadeInUp';
    const delay = element.dataset.delay || 0;
    
    setTimeout(() => {
      element.style.animation = `${animationType} 0.8s ease-out forwards`;
      element.style.opacity = '1';
      element.style.transform = 'translateY(0)';
    }, delay);
  }

  // Add ripple effect to buttons
  addRippleEffect(element) {
    element.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;
      
      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.classList.add('ripple');
      
      this.appendChild(ripple);
      
      setTimeout(() => {
        ripple.remove();
      }, 600);
    });
  }
}

// Enhanced Floating Action Button
class FloatingActionButton {
  constructor() {
    this.createFAB();
    this.setupScrollListener();
  }

  createFAB() {
    const fab = document.createElement('div');
    fab.innerHTML = `
      <button id="fab-button" onclick="scrollToTop()" style="
        position: fixed;
        bottom: 30px;
        right: 30px;
        width: 60px;
        height: 60px;
        border-radius: 50%;
        background: linear-gradient(45deg, #87CEEB, #4682B4);
        border: none;
        color: #1D428A;
        font-size: 24px;
        cursor: pointer;
        box-shadow: 0 4px 20px rgba(135, 206, 235, 0.3);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        z-index: 1000;
        display: none;
        animation: bounceIn 0.6s ease-out;
      ">
        ↑
      </button>
    `;
    document.body.appendChild(fab);
  }

  setupScrollListener() {
    window.addEventListener('scroll', () => {
      const fabButton = document.getElementById('fab-button');
      if (window.pageYOffset > 300) {
        fabButton.style.display = 'block';
        fabButton.style.animation = 'fadeIn 0.3s ease';
      } else {
        fabButton.style.display = 'none';
      }
    });
  }
}

// Enhanced Carousel with smooth transitions
class EnhancedCarousel {
  constructor() {
    this.slideIndex = 0;
    this.lastSlideIndex = 0;
    this.isAutoPlaying = true;
    this.autoPlayInterval = null;
    this.init();
  }

  init() {
    const slides = document.getElementsByClassName("slides");
    const dots = document.getElementsByClassName("dot");
    
    if (slides.length === 0) return;

    this.setupAutoPlay();
    this.setupManualNavigation(dots);
    this.setupTouchSupport();
    this.showSlides(0);
  }

  setupAutoPlay() {
    this.autoPlayInterval = setInterval(() => {
      if (this.isAutoPlaying) {
        this.showSlides(1);
      }
    }, 5000);
  }

  setupManualNavigation(dots) {
    for (let i = 0; i < dots.length; i++) {
      dots[i].addEventListener('click', () => {
        this.slideIndex = i;
        this.showSlides(0, true);
        this.pauseAutoPlay();
        setTimeout(() => this.resumeAutoPlay(), 10000);
      });
    }
  }

  setupTouchSupport() {
    let startX = 0;
    let endX = 0;
    
    const carousel = document.querySelector('.carousel-container');
    if (!carousel) return;

    carousel.addEventListener('touchstart', (e) => {
      startX = e.touches[0].clientX;
    });

    carousel.addEventListener('touchend', (e) => {
      endX = e.changedTouches[0].clientX;
      this.handleSwipe(startX, endX);
    });
  }

  handleSwipe(startX, endX) {
    const threshold = 50;
    const diff = startX - endX;
    
    if (Math.abs(diff) > threshold) {
      if (diff > 0) {
        this.showSlides(1);
      } else {
        this.showSlides(-1);
      }
    }
  }

  pauseAutoPlay() {
    this.isAutoPlaying = false;
  }

  resumeAutoPlay() {
    this.isAutoPlaying = true;
  }

  showSlides(direction = 1, manual = false) {
    const slides = document.getElementsByClassName("slides");
    const dots = document.getElementsByClassName("dot");
    
    if (slides.length === 0) return;

    // Remove all classes and hide all slides
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active", "slide-left", "slide-right");
      slides[i].style.display = "none";
      if (dots[i]) dots[i].classList.remove("active");
    }

    if (manual) {
      this.lastSlideIndex = this.slideIndex;
    } else {
      this.lastSlideIndex = this.slideIndex;
      this.slideIndex += direction;
      if (this.slideIndex >= slides.length) this.slideIndex = 0;
      if (this.slideIndex < 0) this.slideIndex = slides.length - 1;
    }

    // Set outgoing slide direction
    if (typeof this.lastSlideIndex === 'number' && this.lastSlideIndex !== this.slideIndex && !manual) {
      slides[this.lastSlideIndex].style.display = "block";
      slides[this.lastSlideIndex].classList.add(direction > 0 ? "slide-left" : "slide-right");
    }

    // Set incoming slide
    slides[this.slideIndex].style.display = "block";
    slides[this.slideIndex].classList.add("active");
    if (dots[this.slideIndex]) dots[this.slideIndex].classList.add("active");
  }
}

// Enhanced Form Validation with animations
class FormValidator {
  constructor() {
    this.setupFormValidation();
  }

  setupFormValidation() {
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
      const inputs = form.querySelectorAll('input, select, textarea');
      
      inputs.forEach(input => {
        input.addEventListener('blur', (e) => this.validateField(e.target));
        input.addEventListener('input', (e) => this.clearValidation(e.target));
        input.addEventListener('invalid', (e) => this.handleInvalid(e));
      });

      form.addEventListener('submit', (e) => this.handleSubmit(e));
    });
  }

  validateField(field) {
    const value = field.value.trim();
    const isValid = this.checkValidity(field, value);
    
    if (!isValid) {
      this.showError(field);
    } else {
      this.showSuccess(field);
    }
  }

  checkValidity(field, value) {
    const type = field.type;
    const required = field.hasAttribute('required');
    
    if (required && !value) return false;
    
    switch (type) {
      case 'email':
        return this.isValidEmail(value);
      case 'password':
        return value.length >= 6;
      case 'tel':
        return this.isValidPhone(value);
      default:
        return true;
    }
  }

  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  isValidPhone(phone) {
    const phoneRegex = /^[\+]?[1-9][\d]{0,15}$/;
    return phoneRegex.test(phone.replace(/\s/g, ''));
  }

  showError(field) {
    field.style.borderColor = '#dc3545';
    field.style.animation = 'shake 0.5s ease';
    this.showFieldMessage(field, 'error');
  }

  showSuccess(field) {
    field.style.borderColor = '#28a745';
    field.style.animation = 'pulse 0.3s ease';
    this.showFieldMessage(field, 'success');
  }

  showFieldMessage(field, type) {
    let message = field.parentNode.querySelector('.field-message');
    if (!message) {
      message = document.createElement('div');
      message.className = 'field-message';
      field.parentNode.appendChild(message);
    }
    
    message.textContent = this.getFieldMessage(field, type);
    message.className = `field-message ${type}`;
    message.style.animation = 'fadeIn 0.3s ease';
  }

  getFieldMessage(field, type) {
    if (type === 'error') {
      if (field.type === 'email') return 'Please enter a valid email address';
      if (field.type === 'password') return 'Password must be at least 6 characters';
      return 'This field is required';
    }
    return '✓ Valid';
  }

  clearValidation(field) {
    field.style.animation = '';
    field.style.borderColor = '';
    const message = field.parentNode.querySelector('.field-message');
    if (message) {
      message.remove();
    }
  }

  handleInvalid(e) {
    e.preventDefault();
    this.showError(e.target);
  }

  handleSubmit(e) {
    const form = e.target;
    const inputs = form.querySelectorAll('input, select, textarea');
    let isValid = true;
    
    inputs.forEach(input => {
      if (!this.checkValidity(input, input.value.trim())) {
        this.showError(input);
        isValid = false;
      }
    });
    
    if (!isValid) {
      e.preventDefault();
      this.showFormError(form);
    } else {
      this.showFormSuccess(form);
    }
  }

  showFormError(form) {
    const errorDiv = form.querySelector('.form-error') || document.createElement('div');
    errorDiv.className = 'form-error';
    errorDiv.textContent = 'Please correct the errors above.';
    errorDiv.style.animation = 'shake 0.5s ease';
    
    if (!form.querySelector('.form-error')) {
      form.appendChild(errorDiv);
    }
  }

  showFormSuccess(form) {
    const successDiv = form.querySelector('.form-success') || document.createElement('div');
    successDiv.className = 'form-success';
    successDiv.textContent = 'Form submitted successfully!';
    successDiv.style.animation = 'fadeIn 0.5s ease';
    
    if (!form.querySelector('.form-success')) {
      form.appendChild(successDiv);
    }
  }
}

// Enhanced Search with debouncing and animations
class EnhancedSearch {
  constructor() {
    this.searchTimeout = null;
    this.setupSearch();
  }

  setupSearch() {
    const searchInputs = document.querySelectorAll('.search-input, #searchInput');
    searchInputs.forEach(input => {
      input.addEventListener('input', (e) => this.handleSearch(e.target));
      input.addEventListener('focus', (e) => this.handleFocus(e.target));
      input.addEventListener('blur', (e) => this.handleBlur(e.target));
    });
  }

  handleSearch(input) {
    clearTimeout(this.searchTimeout);
    
    this.searchTimeout = setTimeout(() => {
      this.performSearch(input.value);
    }, 300);
  }

  performSearch(query) {
    const table = document.getElementById("directoryTable");
    if (!table) return;
    
    const tr = table.getElementsByTagName("tr");
    let visibleCount = 0;

    for (let i = 1; i < tr.length; i++) {
      const td = tr[i].getElementsByTagName("td")[0]; 
      if (td) {
        const txtValue = td.textContent || td.innerText;
        const shouldShow = txtValue.toUpperCase().indexOf(query.toUpperCase()) > -1;
        
        if (shouldShow) {
          tr[i].style.display = "";
          tr[i].style.animation = "slideIn 0.3s ease";
          visibleCount++;
        } else {
          tr[i].style.display = "none";
        }
      }
    }
    
    this.showSearchResults(visibleCount);
  }

  showSearchResults(count) {
    const noResults = document.getElementById("noResults");
    if (noResults) {
      if (count === 0) {
        noResults.style.display = "block";
        noResults.style.animation = "fadeIn 0.3s ease";
      } else {
        noResults.style.display = "none";
      }
    }
  }

  handleFocus(input) {
    input.style.transform = 'scale(1.02)';
    input.style.boxShadow = '0 0 0 3px rgba(135, 206, 235, 0.3)';
  }

  handleBlur(input) {
    input.style.transform = 'scale(1)';
    input.style.boxShadow = '0 2px 8px rgba(29,66,138,0.07)';
  }
}

// Authentication functions
function login(email, password) {
  const user = USERS[email];
  if (user && user.password === password) {
    currentUser = { email, ...user };
    userRole = user.role;
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('userRole', userRole);
    return true;
  }
  return false;
}

function logout() {
  currentUser = null;
  userRole = null;
  localStorage.removeItem('currentUser');
  localStorage.removeItem('userRole');
  window.location.href = 'index.html';
}

function isLoggedIn() {
  return currentUser !== null;
}

function hasPermission(permission) {
  if (!userRole) return false;
  return PERMISSIONS[userRole]?.includes(permission) || false;
}

function checkAuth(requiredRole) {
  if (!isLoggedIn()) {
    alert('Please login to access this page.');
    window.location.href = 'login.html';
    return false;
  }
  if (userRole !== requiredRole && userRole !== ROLES.ADMIN) {
    alert('Access denied. You do not have permission to view this page.');
    window.location.href = 'index.html';
    return false;
  }
  return true;
}

// Initialize user session
function initializeSession() {
  const currentPage = window.location.pathname.split('/').pop();
  
  if (currentPage === 'index.html' || currentPage === '') {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
    currentUser = null;
    userRole = null;
    updateNavigation();
    return;
  }
  
  const savedUser = localStorage.getItem('currentUser');
  const savedRole = localStorage.getItem('userRole');
  
  if (savedUser && savedRole) {
    currentUser = JSON.parse(savedUser);
    userRole = savedRole;
    updateNavigation();
    loadRoleBasedContent();
  } else {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
    currentUser = null;
    userRole = null;
    updateNavigation();
  }
}

// Update navigation based on user role
function updateNavigation() {
  const navLinks = document.querySelector('.nav-links');
  if (!navLinks) return;

  navLinks.innerHTML = '';

  navLinks.innerHTML += `
    <li><a href="index.html" aria-label="Home"><i class="fas fa-home"></i> Home</a>
  `;

  navLinks.innerHTML += `
    <li class="dropdown">
      <a href="#" aria-label="Academics dropdown" aria-expanded="false">
        <i class="fas fa-graduation-cap"></i> Academics <i class="fas fa-caret-down"></i>
      </a>
      <div class="dropdown-content">
        <a href="academics.html"><i class="fas fa-book"></i> Programmes</a>
      </div>
    </li>
  `;

  if (userRole === ROLES.FACULTY || userRole === ROLES.ADMIN) {
    navLinks.innerHTML += `
      <li><a href="directory.html" aria-label="Directory"><i class="fas fa-address-book"></i> Directory</a></li>
    `;
  } else if (userRole === ROLES.STUDENT) {
    navLinks.innerHTML += `
      <li><a href="directory.html" aria-label="Faculty Directory"><i class="fas fa-address-book"></i> Faculty Directory</a></li>
    `;
  }
  
  if (userRole === ROLES.ADMIN) {
    navLinks.innerHTML += `
      <li><a href="analytics.html" aria-label="Analytics"><i class="fas fa-chart-bar"></i> Analytics</a></li>
    `;
  }
  
  if (userRole === ROLES.FACULTY) {
    navLinks.innerHTML += `
      <li><a href="attendance.html" aria-label="Attendance"><i class="fas fa-clipboard-check"></i> Attendance</a></li>
    `;
  }
  
  if (userRole === ROLES.ADMIN) {
    navLinks.innerHTML += `
      <li><a href="admin.html" aria-label="Admin"><i class="fas fa-cog"></i> Admin</a></li>
    `;
  }

  if (isLoggedIn()) {
    navLinks.innerHTML += `
      <li class="dropdown">
        <a href="#" aria-label="User menu" aria-expanded="false">
          <i class="fas fa-user-circle"></i> ${currentUser.name} <i class="fas fa-caret-down"></i>
        </a>
        <div class="dropdown-content">
          <a href="dashboard.html"><i class="fas fa-tachometer-alt"></i> Dashboard</a>
          <a href="profile.html"><i class="fas fa-user-edit"></i> Profile</a>
          <a href="#" onclick="logout()"><i class="fas fa-sign-out-alt"></i> Logout</a>
        </div>
      </li>
    `;
  } else {
    navLinks.innerHTML += `
      <li><a href="login.html" aria-label="Login"><i class="fas fa-user"></i> Login</a></li>
    `;
  }

  initializeDropdowns();
}

// Load role-based content
function loadRoleBasedContent() {
  const currentPage = window.location.pathname.split('/').pop();
  console.log(`Loading content for page: ${currentPage}`);
}

// Enhanced attendance toggle with animations
function toggleAttendance(button) {
  const isPresent = button.classList.contains('present');
  
  if (isPresent) {
    button.classList.remove('present');
    button.textContent = 'Mark Present';
    button.style.background = 'linear-gradient(45deg, #0074D9, #0056b3)';
    button.style.animation = 'bounce 0.6s ease';
  } else {
    button.classList.add('present');
    button.textContent = 'Present';
    button.style.background = 'linear-gradient(45deg, #28a745, #20c997)';
    button.style.animation = 'bounce 0.6s ease';
  }
  
  setTimeout(() => {
    button.style.animation = '';
  }, 600);
}

// Enhanced directory search with animations
function searchDirectory() {
  const input = document.getElementById("searchInput")?.value.toUpperCase();
  const table = document.getElementById("directoryTable");
  if (!input || !table) return;
  
  const tr = table.getElementsByTagName("tr");
  let visibleCount = 0;

  for (let i = 1; i < tr.length; i++) {
    const td = tr[i].getElementsByTagName("td")[0]; 
    if (td) {
      const txtValue = td.textContent || td.innerText;
      const shouldShow = txtValue.toUpperCase().indexOf(input) > -1;
      
      if (shouldShow) {
        tr[i].style.display = "";
        tr[i].style.animation = "slideIn 0.3s ease";
        visibleCount++;
      } else {
        tr[i].style.display = "none";
      }
    }
  }
  
  const noResults = document.getElementById("noResults");
  if (noResults) {
    if (visibleCount === 0) {
      noResults.style.display = "block";
      noResults.style.animation = "fadeIn 0.3s ease";
    } else {
      noResults.style.display = "none";
    }
  }
}

// Dropdown initialization
function initializeDropdowns() {
  const dropdowns = document.querySelectorAll('.dropdown');

  dropdowns.forEach(dropdown => {
    const dropdownContent = dropdown.querySelector('.dropdown-content');
    const dropdownToggle = dropdown.querySelector('a');

    dropdownContent.classList.remove('open');
    dropdownContent.style.display = '';
    dropdownContent.style.opacity = '';
    dropdownContent.style.transform = '';

    dropdownToggle.addEventListener('click', (e) => {
      if (window.innerWidth <= 900 || 'ontouchstart' in window) {
        e.preventDefault();
        const isOpen = dropdownContent.classList.contains('open');
        document.querySelectorAll('.dropdown-content.open').forEach(content => {
          content.classList.remove('open');
        });
        if (!isOpen) {
          dropdownContent.classList.add('open');
        }
      }
    });

    dropdownToggle.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        dropdownToggle.click();
      }
    });

    document.addEventListener('click', (e) => {
      if (!dropdown.contains(e.target) && window.innerWidth <= 900) {
        dropdownContent.classList.remove('open');
      }
    });
  });
}

// Smooth scroll to sections
function smoothScrollTo(elementId) {
  const element = document.getElementById(elementId);
  if (element) {
    element.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
}

// Scroll to top function
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}

// Enhanced keyboard navigation
function addKeyboardNavigation() {
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      const dropdowns = document.querySelectorAll('.dropdown-content');
      dropdowns.forEach(dropdown => {
        dropdown.style.display = 'none';
        dropdown.style.opacity = '0';
        dropdown.style.transform = 'translateY(-10px)';
      });
    }
  });
}

// Enhanced loading screen
function addLoadingScreen() {
  const loader = document.createElement('div');
  loader.innerHTML = `
    <div id="loader" style="
      position: fixed;
      top: 0;
      left: 0;
      width: 100%;
      height: 100%;
      background: linear-gradient(135deg, #0a0a0a 0%, #1a1a1a 50%, #0f0f0f 100%);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
      transition: opacity 0.5s ease;
    ">
      <div style="
        width: 50px;
        height: 50px;
        border: 3px solid rgba(135, 206, 235, 0.3);
        border-top: 3px solid #87CEEB;
        border-radius: 50%;
        animation: spin 1s linear infinite;
      "></div>
    </div>
  `;
  
  const spinStyle = document.createElement('style');
  spinStyle.textContent = `
    @keyframes spin {
      0% { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `;
  document.head.appendChild(spinStyle);
  
  document.body.appendChild(loader);
  
  window.addEventListener('load', () => {
    setTimeout(() => {
      const loader = document.getElementById('loader');
      if (loader) {
        loader.style.opacity = '0';
        setTimeout(() => {
          loader.remove();
        }, 500);
      }
    }, 1000);
  });
}

// Initialize all enhancements when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  const currentPage = window.location.pathname.split('/').pop();
  if (currentPage === 'index.html' || currentPage === '') {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('userRole');
  }
  
  // Initialize all systems
  initializeSession();
  initializeDropdowns();
  addKeyboardNavigation();
  addLoadingScreen();
  
  // Initialize enhanced systems
  const animationManager = new AnimationManager();
  const floatingActionButton = new FloatingActionButton();
  const formValidator = new FormValidator();
  const enhancedSearch = new EnhancedSearch();
  
  // Initialize carousel if present
  if (document.querySelector('.carousel-section')) {
    const carousel = new EnhancedCarousel();
  }
  
  // Add smooth transitions for all interactive elements
  const interactiveElements = document.querySelectorAll('a, button, input, select, textarea');
  interactiveElements.forEach(element => {
    element.style.transition = 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)';
  });
});

// Enhanced styles for animations
const enhancedStyles = document.createElement('style');
enhancedStyles.textContent = `
  @keyframes pulse {
    0%, 100% { transform: scale(1.3); }
    50% { transform: scale(1.5); }
  }
  
  @keyframes slideIn {
    from {
      opacity: 0;
      transform: translateY(30px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
  
  @keyframes fadeIn {
    from { opacity: 0; }
    to { opacity: 1; }
  }
  
  @keyframes bounce {
    0%, 20%, 50%, 80%, 100% {
      transform: translateY(0);
    }
    40% {
      transform: translateY(-10px);
    }
    60% {
      transform: translateY(-5px);
    }
  }
  
  @keyframes ripple {
    0% {
      transform: scale(0);
      opacity: 1;
    }
    100% {
      transform: scale(4);
      opacity: 0;
    }
  }
  
  .ripple {
    position: absolute;
    border-radius: 50%;
    background: rgba(255, 255, 255, 0.6);
    transform: scale(0);
    animation: ripple 0.6s linear;
    pointer-events: none;
  }
  
  .status {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.9em;
    font-weight: 500;
  }
  
  .status.present {
    background: rgba(40, 167, 69, 0.2);
    color: #28a745;
  }
  
  .status.absent {
    background: rgba(220, 53, 69, 0.2);
    color: #dc3545;
  }
  
  .status.in-progress {
    background: rgba(255, 193, 7, 0.2);
    color: #ffc107;
  }
  
  .status.completed {
    background: rgba(40, 167, 69, 0.2);
    color: #28a745;
  }
  
  .role {
    padding: 4px 8px;
    border-radius: 4px;
    font-size: 0.9em;
    font-weight: 500;
  }
  
  .role.faculty {
    background: rgba(13, 110, 253, 0.2);
    color: #0d6efd;
  }
  
  .role.student {
    background: rgba(25, 135, 84, 0.2);
    color: #198754;
  }
  
  .btn-primary, .btn-secondary, .btn-small {
    padding: 8px 16px;
    border: none;
    border-radius: 6px;
    cursor: pointer;
    font-weight: 500;
    transition: all 0.3s ease;
  }
  
  .btn-primary {
    background: linear-gradient(45deg, #ffd700, #ffed4e);
    color: #1a1a1a;
  }
  
  .btn-secondary {
    background: linear-gradient(45deg, #6c757d, #495057);
    color: white;
  }
  
  .btn-small {
    padding: 4px 8px;
    font-size: 0.8em;
  }
  
  .attendance-btn {
    padding: 12px 24px;
    background: linear-gradient(45deg, #28a745, #20c997);
    color: white;
    border: none;
    border-radius: 8px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.3s ease;
  }
  
  .attendance-btn:hover {
    transform: translateY(-2px);
    box-shadow: 0 4px 15px rgba(40, 167, 69, 0.3);
  }
  
  .search-input {
    padding: 10px 15px;
    border: 2px solid rgba(255, 215, 0, 0.2);
    border-radius: 8px;
    background: rgba(34, 34, 34, 0.8);
    color: #f5f5dc;
    font-size: 1em;
    width: 300px;
    margin-right: 10px;
  }
  
  .directory-controls, .project-controls, .attendance-controls {
    display: flex;
    gap: 10px;
    margin-bottom: 20px;
    align-items: center;
  }
  
  .field-message {
    font-size: 0.9em;
    margin-top: 5px;
    padding: 5px 10px;
    border-radius: 4px;
    animation: fadeIn 0.3s ease;
  }
  
  .field-message.error {
    background: rgba(220, 53, 69, 0.1);
    color: #dc3545;
    border: 1px solid rgba(220, 53, 69, 0.3);
  }
  
  .field-message.success {
    background: rgba(40, 167, 69, 0.1);
    color: #28a745;
    border: 1px solid rgba(40, 167, 69, 0.3);
  }
  
  .form-error {
    background: rgba(220, 53, 69, 0.1);
    color: #dc3545;
    padding: 10px;
    border-radius: 4px;
    margin-top: 10px;
    border: 1px solid rgba(220, 53, 69, 0.3);
  }
  
  .form-success {
    background: rgba(40, 167, 69, 0.1);
    color: #28a745;
    padding: 10px;
    border-radius: 4px;
    margin-top: 10px;
    border: 1px solid rgba(40, 167, 69, 0.3);
  }
  
  .scroll-progress {
    position: fixed;
    top: 0;
    left: 0;
    width: 0%;
    height: 3px;
    background: linear-gradient(90deg, #87CEEB, #4682B4);
    z-index: 9999;
    transition: width 0.1s ease;
  }
  
  .skeleton {
    background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
    background-size: 200% 100%;
    animation: shimmer 1.5s infinite;
  }
`;
document.head.appendChild(enhancedStyles);
