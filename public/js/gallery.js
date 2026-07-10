// Gallery Page JavaScript - 写真集ページ専用スクリプト

document.addEventListener('DOMContentLoaded', function() {
  // Initialize common features
  initScrollToTop();
  initProfileImageInteraction();
  createFloatingParticles();

  // Initialize gallery features
  renderPhotoGrid();
  initPhotoGallery();
  initBackButton();
});

// 戻るボタンの初期化
function initBackButton() {
  const backButton = document.querySelector('.back-button');
  if (backButton) {
    backButton.addEventListener('click', (e) => {
      e.preventDefault();
      history.back();
    });
  }
}

// js/car-photos-data.js の CAR_PHOTOS リストから写真グリッドを生成
function renderPhotoGrid() {
  const grid = document.getElementById('photoGrid');
  if (!grid || typeof CAR_PHOTOS === 'undefined') return;

  grid.innerHTML = CAR_PHOTOS.map((filename, index) => {
    const number = index + 1;
    return `
      <div class="photo-item" data-index="${index}" role="button" tabindex="0" aria-label="ホンダ CR-Z 写真 ${number} を拡大表示">
        <img src="img/car/${filename}" alt="ホンダ CR-Z 写真 ${number}" loading="lazy" decoding="async">
      </div>
    `;
  }).join('');
}

// フォトギャラリーの初期化
function initPhotoGallery() {
  const modal = document.getElementById('photoModal');
  const modalImage = document.getElementById('modalImage');
  const modalCounter = document.getElementById('modalCounter');
  const photoItems = document.querySelectorAll('.photo-item');
  const closeBtn = document.querySelector('.modal-close');
  const prevBtn = document.querySelector('.modal-prev');
  const nextBtn = document.querySelector('.modal-next');

  let currentIndex = 0;
  const totalPhotos = photoItems.length;
  let isTransitioning = false;

  // 写真クリックでモーダルを開く
  photoItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openModal(index);
    });

    // キーボード操作(Enter/Space)でもモーダルを開く
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openModal(index);
      }
    });
  });

  // モーダルを開く
  function openModal(index) {
    currentIndex = index;
    const photoItem = photoItems[index];
    
    // 画像ソースを取得（プレースホルダーの場合は何も表示しない）
    const img = photoItem.querySelector('img');
    if (img) {
      modalImage.src = img.src;
      modalImage.alt = img.alt || 'Car Photo';
    } else {
      // プレースホルダーの場合はモーダルを開かない
      return;
    }

    updateCounter();
    
    // スムーズなフェードイン
    modal.style.display = 'flex';
    requestAnimationFrame(() => {
      modal.classList.add('active');
      modalImage.classList.add('image-visible');
    });
    
    document.body.style.overflow = 'hidden';
  }

  // モーダルを閉じる
  function closeModal() {
    // スムーズなフェードアウト
    modalImage.classList.remove('image-visible');
    modal.classList.remove('active');
    
    setTimeout(() => {
      modal.style.display = 'none';
      document.body.style.overflow = '';
    }, 300);
  }

  // カウンターを更新
  function updateCounter() {
    modalCounter.textContent = `${currentIndex + 1} / ${totalPhotos}`;
  }

  // 次の写真
  function nextPhoto() {
    if (isTransitioning) return;
    isTransitioning = true;
    
    currentIndex = (currentIndex + 1) % totalPhotos;
    transitionImage('next');
  }

  // 前の写真
  function prevPhoto() {
    if (isTransitioning) return;
    isTransitioning = true;
    
    currentIndex = (currentIndex - 1 + totalPhotos) % totalPhotos;
    transitionImage('prev');
  }

  // 画像のトランジション
  function transitionImage(direction) {
    const img = photoItems[currentIndex].querySelector('img');
    if (!img) {
      isTransitioning = false;
      return;
    }

    // フェードアウト
    modalImage.classList.remove('image-visible');
    
    setTimeout(() => {
      // 画像を更新
      modalImage.src = img.src;
      modalImage.alt = img.alt || 'Car Photo';
      updateCounter();
      
      // フェードイン
      requestAnimationFrame(() => {
        modalImage.classList.add('image-visible');
      });
      
      setTimeout(() => {
        isTransitioning = false;
      }, 300);
    }, 200);
  }

  // イベントリスナー
  closeBtn.addEventListener('click', closeModal);
  nextBtn.addEventListener('click', nextPhoto);
  prevBtn.addEventListener('click', prevPhoto);

  // モーダル背景クリックで閉じる
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // キーボード操作
  document.addEventListener('keydown', (e) => {
    if (!modal.classList.contains('active')) return;

    switch(e.key) {
      case 'Escape':
        closeModal();
        break;
      case 'ArrowLeft':
        prevPhoto();
        break;
      case 'ArrowRight':
        nextPhoto();
        break;
    }
  });

  // タッチスワイプ対応
  let touchStartX = 0;
  let touchEndX = 0;

  modal.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
  }, { passive: true });

  modal.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  }, { passive: true });

  function handleSwipe() {
    const swipeThreshold = 50;
    const diff = touchEndX - touchStartX;
    
    if (Math.abs(diff) < swipeThreshold) return;
    
    if (diff < 0) {
      // 左スワイプ - 次の写真
      nextPhoto();
    } else {
      // 右スワイプ - 前の写真
      prevPhoto();
    }
  }
}

// フェードインアニメーション
function initFadeInAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1
  });

  document.querySelectorAll('.photo-item').forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateY(30px)';
    item.style.transition = `all 0.6s ease ${index * 0.1}s`;
    observer.observe(item);
  });
}

// ページロード時にアニメーションを初期化
window.addEventListener('load', () => {
  initFadeInAnimations();
});
