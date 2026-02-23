// Index Page JavaScript - 公開版専用機能

document.addEventListener('DOMContentLoaded', () => {
  // Typing effect for name
  const nameElement = document.querySelector('h1');
  if (nameElement) {
    const originalText = nameElement.textContent;
    typingEffect(nameElement, originalText, 100, 500);
  }
  
  // Bounce animation for profile image on interval
  const profileImage = document.querySelector('.profile-image');
  if (profileImage) {
    setInterval(() => {
      profileImage.classList.add('bounce');
      setTimeout(() => {
        profileImage.classList.remove('bounce');
      }, 600);
    }, 5000);
  }
  
  // Animated link appearance
  const links = document.querySelectorAll('.link-button');
  links.forEach((link, index) => {
    link.style.opacity = '0';
    link.style.transform = 'translateY(20px)';
    
    setTimeout(() => {
      link.style.transition = 'all 0.5s ease';
      link.style.opacity = '1';
      link.style.transform = 'translateY(0)';
    }, 800 + (index * 100));
  });
  
  // Bio fade in
  const bio = document.querySelector('.bio');
  if (bio) {
    bio.style.opacity = '0';
    setTimeout(() => {
      bio.style.transition = 'opacity 1s ease';
      bio.style.opacity = '1';
    }, 1500);
  }
  
  // Subtitle fade in
  const subtitle = document.querySelector('.subtitle');
  if (subtitle) {
    subtitle.style.opacity = '0';
    setTimeout(() => {
      subtitle.style.transition = 'opacity 0.8s ease';
      subtitle.style.opacity = '1';
    }, 1200);
  }
  
  // Private link hover effect
  const privateLink = document.querySelector('.private-link a');
  if (privateLink) {
    privateLink.addEventListener('mouseenter', function() {
      this.style.transform = 'translateX(5px)';
      this.style.transition = 'all 0.3s ease';
    });
    privateLink.addEventListener('mouseleave', function() {
      this.style.transform = 'translateX(0)';
    });
  }
  
  // Add hover sound effect (optional - can be enabled with actual sound file)
  links.forEach(link => {
    link.addEventListener('mouseenter', () => {
      // Could add sound here if needed
      link.style.letterSpacing = '0.5px';
    });
    link.addEventListener('mouseleave', () => {
      link.style.letterSpacing = '0px';
    });
  });
  
  // Track time on page
  let timeOnPage = 0;
  setInterval(() => {
    timeOnPage++;
    // Could send analytics here
  }, 1000);
  
  // Easter egg: Triple click on profile image
  let clickCount = 0;
  let clickTimer = null;
  
  if (profileImage) {
    profileImage.addEventListener('click', () => {
      clickCount++;
      
      if (clickTimer) {
        clearTimeout(clickTimer);
      }
      
      clickTimer = setTimeout(() => {
        if (clickCount === 3) {
          // Easter egg effect
          const colors = ['#667eea', '#764ba2', '#f093fb', '#4facfe'];
          let colorIndex = 0;
          
          const colorInterval = setInterval(() => {
            profileImage.style.background = `linear-gradient(135deg, ${colors[colorIndex % colors.length]}, ${colors[(colorIndex + 1) % colors.length]})`;
            colorIndex++;
            
            if (colorIndex > 8) {
              clearInterval(colorInterval);
              profileImage.style.background = 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)';
            }
          }, 200);
        }
        
        clickCount = 0;
      }, 500);
    });
  }
  
  console.log('🎉 公開版ページが読み込まれました！');
});
