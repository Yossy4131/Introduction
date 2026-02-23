// Profile Page JavaScript - 本名版専用機能

document.addEventListener('DOMContentLoaded', () => {
  // Scroll animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        
        // Animate progress bars when visible
        const progressBars = entry.target.querySelectorAll('.progress-fill');
        progressBars.forEach(bar => {
          const percent = bar.getAttribute('data-percent');
          setTimeout(() => {
            bar.style.width = percent + '%';
          }, 200);
        });
      }
    });
  }, observerOptions);

  // Observe all sections
  document.querySelectorAll('.section').forEach(section => {
    observer.observe(section);
  });

  // Skill cards click effect
  const skillCards = document.querySelectorAll('.skill-card');
  skillCards.forEach(card => {
    card.addEventListener('click', function() {
      this.style.animation = 'none';
      setTimeout(() => {
        this.style.animation = '';
      }, 10);
      
      // Add pulse effect
      const icon = this.querySelector('.skill-icon');
      if (icon) {
        icon.style.animation = 'pulse 0.5s ease';
        setTimeout(() => {
          icon.style.animation = '';
        }, 500);
      }
    });
  });

  // Add pulse animation
  if (!document.getElementById('pulse-style')) {
    const style = document.createElement('style');
    style.id = 'pulse-style';
    style.textContent = `
      @keyframes pulse {
        0%, 100% { transform: scale(1); }
        50% { transform: scale(1.3); }
      }
    `;
    document.head.appendChild(style);
  }

  // Timeline items reveal on scroll
  const timelineItems = document.querySelectorAll('.timeline-item');
  timelineItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    item.style.transition = `all 0.6s ease ${index * 0.2}s`;
  });

  const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const items = entry.target.querySelectorAll('.timeline-item');
        items.forEach(item => {
          item.style.opacity = '1';
          item.style.transform = 'translateX(0)';
        });
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline').forEach(timeline => {
    timelineObserver.observe(timeline);
  });

  // Add typing effect to name
  const nameElement = document.querySelector('h1');
  if (nameElement) {
    const originalText = nameElement.textContent;
    typingEffect(nameElement, originalText, 100, 500);
  }

  // Add gradient animation to section headers
  const sectionHeaders = document.querySelectorAll('.section-header');
  sectionHeaders.forEach(header => {
    header.addEventListener('mouseenter', function() {
      this.style.transform = 'scale(1.05)';
      this.style.transition = 'transform 0.3s ease';
    });
    header.addEventListener('mouseleave', function() {
      this.style.transform = 'scale(1)';
    });
  });

  // Badge interaction
  const badge = document.querySelector('.badge');
  if (badge) {
    badge.addEventListener('click', () => {
      badge.style.animation = 'pulse 0.5s ease';
      setTimeout(() => {
        badge.style.animation = '';
      }, 500);
    });
  }

  // Info items hover effect
  const infoItems = document.querySelectorAll('.info-item');
  infoItems.forEach(item => {
    item.addEventListener('mouseenter', function() {
      const icon = document.createElement('span');
      icon.textContent = '→';
      icon.style.marginRight = '10px';
      icon.style.color = 'rgba(102, 126, 234, 0.8)';
      icon.style.transition = 'all 0.3s ease';
      icon.className = 'info-arrow';
      
      if (!this.querySelector('.info-arrow')) {
        this.querySelector('.info-label').prepend(icon);
      }
    });
    
    item.addEventListener('mouseleave', function() {
      const arrow = this.querySelector('.info-arrow');
      if (arrow) {
        arrow.remove();
      }
    });
  });

  // Skill card progress animation on hover
  skillCards.forEach(card => {
    card.addEventListener('mouseenter', function() {
      const progressFill = this.querySelector('.progress-fill');
      if (progressFill) {
        const currentWidth = progressFill.style.width;
        progressFill.style.width = '100%';
        
        this.addEventListener('mouseleave', function handler() {
          progressFill.style.width = currentWidth;
          this.removeEventListener('mouseleave', handler);
        });
      }
    });
  });

  // Back link animation
  const backLink = document.querySelector('.back-link a');
  if (backLink) {
    backLink.addEventListener('mouseenter', function() {
      this.style.transform = 'translateX(-5px)';
      this.style.transition = 'all 0.3s ease';
    });
    backLink.addEventListener('mouseleave', function() {
      this.style.transform = 'translateX(0)';
    });
  }

  // Count up animation for timeline dates
  function animateCountUp(element, target) {
    let current = 0;
    const increment = target / 50;
    const timer = setInterval(() => {
      current += increment;
      if (current >= target) {
        current = target;
        clearInterval(timer);
      }
      element.textContent = Math.floor(current);
    }, 20);
  }

  // Add section number indicators
  const sections = document.querySelectorAll('.section');
  sections.forEach((section, index) => {
    const indicator = document.createElement('div');
    indicator.style.position = 'absolute';
    indicator.style.top = '20px';
    indicator.style.right = '20px';
    indicator.style.width = '30px';
    indicator.style.height = '30px';
    indicator.style.borderRadius = '50%';
    indicator.style.background = 'rgba(102, 126, 234, 0.2)';
    indicator.style.display = 'flex';
    indicator.style.alignItems = 'center';
    indicator.style.justifyContent = 'center';
    indicator.style.fontSize = '12px';
    indicator.style.color = 'rgba(255, 255, 255, 0.6)';
    indicator.style.fontWeight = 'bold';
    indicator.textContent = index + 1;
    
    const container = section.querySelector('.container');
    if (container) {
      container.style.position = 'relative';
      container.appendChild(indicator);
    }
  });

  console.log('📋 本名版プロフィールページが読み込まれました！');
});
