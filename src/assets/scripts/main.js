// Mobile menu functionality
document.addEventListener('DOMContentLoaded', function() {
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');

  if (mobileMenuBtn && mobileMenu) {
    mobileMenuBtn.addEventListener('click', function() {
      mobileMenu.classList.toggle('hidden');
    });
  }

  // Initialize theme
  const savedTheme = localStorage.getItem('theme') || 'dark';
  document.documentElement.setAttribute('data-theme', savedTheme);

  // Smooth scrolling for anchor links
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });

  // Fade in animation on scroll
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('fade-in-visible');
      }
    });
  }, observerOptions);

  document.querySelectorAll('.fade-in-card').forEach(el => {
    observer.observe(el);
  });

  // Copy scripture functionality
  document.querySelectorAll('.copy-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const scriptureBlock = this.closest('.scripture-block');
      const text = scriptureBlock.querySelector('.scripture-text');
      const reference = scriptureBlock.querySelector('.text-muted-custom');
      
      if (text && reference) {
        const fullText = `${text.textContent.trim()}\n\n— ${reference.textContent.trim()}`;
        navigator.clipboard.writeText(fullText).then(() => {
          this.textContent = 'Copied!';
          setTimeout(() => {
            this.textContent = 'Copy';
          }, 2000);
        });
      }
    });
  });
});

// Theme toggle function
function toggleTheme() {
  const html = document.documentElement;
  const currentTheme = html.getAttribute('data-theme');
  const newTheme = currentTheme === 'light' ? 'dark' : 'light';
  html.setAttribute('data-theme', newTheme);
  localStorage.setItem('theme', newTheme);
}

// Form validation and enhancement
function validateEmail(email) {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
}

// Prayer form enhancement
document.addEventListener('DOMContentLoaded', function() {
  const prayerForm = document.querySelector('#prayer-form');
  if (prayerForm) {
    prayerForm.addEventListener('submit', function(e) {
      const honeypot = this.querySelector('input[name="website"]');
      if (honeypot && honeypot.value) {
        e.preventDefault();
        return false;
      }
    });
  }
});

// Back to top functionality
function addBackToTopButton() {
  const backToTopBtn = document.createElement('button');
  backToTopBtn.innerHTML = '↑';
  backToTopBtn.className = 'btn-custom fixed bottom-20 right-4 w-12 h-12 rounded-full shadow-lg hidden';
  backToTopBtn.setAttribute('aria-label', 'Back to top');
  
  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  document.body.appendChild(backToTopBtn);

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      backToTopBtn.classList.remove('hidden');
    } else {
      backToTopBtn.classList.add('hidden');
    }
  });
}

// Initialize back to top button
document.addEventListener('DOMContentLoaded', addBackToTopButton);