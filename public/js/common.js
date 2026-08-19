// Common JavaScript Functions - 共通機能

// Scroll to top button
function initScrollToTop() {
  const scrollTopBtn = document.getElementById('scrollTop');

  if (!scrollTopBtn) return;

  window.addEventListener('scroll', () => {
    if (window.pageYOffset > 300) {
      scrollTopBtn.classList.add('visible');
    } else {
      scrollTopBtn.classList.remove('visible');
    }
  });

  scrollTopBtn.addEventListener('click', () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });
}

// Profile image click easter egg (subtle tilt)
function initProfileImageInteraction() {
  const profileImage = document.querySelector('.profile-image');
  if (!profileImage) return;

  profileImage.addEventListener('click', () => {
    profileImage.style.transition = 'transform 0.5s cubic-bezier(0.34, 1.56, 0.64, 1)';
    profileImage.style.transform = 'scale(1.08) rotate(-6deg)';
    setTimeout(() => {
      profileImage.style.transform = '';
    }, 500);
  });
}

// Add ripple effect to buttons
function initRippleEffect() {
  const linkButtons = document.querySelectorAll('.link-button');

  linkButtons.forEach(button => {
    button.addEventListener('click', function(e) {
      const ripple = document.createElement('span');
      const rect = this.getBoundingClientRect();
      const size = Math.max(rect.width, rect.height);
      const x = e.clientX - rect.left - size / 2;
      const y = e.clientY - rect.top - size / 2;

      ripple.style.width = ripple.style.height = size + 'px';
      ripple.style.left = x + 'px';
      ripple.style.top = y + 'px';
      ripple.style.position = 'absolute';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(14, 165, 233, 0.25)';
      ripple.style.transform = 'scale(0)';
      ripple.style.animation = 'ripple 0.6s ease-out';
      ripple.style.pointerEvents = 'none';

      this.appendChild(ripple);

      setTimeout(() => ripple.remove(), 600);
    });
  });

  // Add ripple animation
  if (!document.getElementById('ripple-style')) {
    const rippleStyle = document.createElement('style');
    rippleStyle.id = 'ripple-style';
    rippleStyle.textContent = `
      @keyframes ripple {
        to {
          transform: scale(2.2);
          opacity: 0;
        }
      }
    `;
    document.head.appendChild(rippleStyle);
  }
}

// Typing effect
function typingEffect(element, text, speed = 100, delay = 500) {
  if (!element) return;

  element.textContent = '';
  let charIndex = 0;

  function typeWriter() {
    if (charIndex < text.length) {
      element.textContent += text.charAt(charIndex);
      charIndex++;
      setTimeout(typeWriter, speed);
    }
  }

  setTimeout(typeWriter, delay);
}

// Initialize common features
function initCommonFeatures() {
  initScrollToTop();
  initProfileImageInteraction();
  initRippleEffect();

  console.log('🎨 共通機能が読み込まれました！');
}

// Run on DOM load
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initCommonFeatures);
} else {
  initCommonFeatures();
}
