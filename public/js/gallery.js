// Gallery Page JavaScript - 写真集ページ専用スクリプト

document.addEventListener('DOMContentLoaded', function() {
  // Initialize common features
  initScrollToTop();
  initProfileImageInteraction();
  createFloatingParticles();

  // Initialize gallery features
  initPhotoGallery();
});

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

  // 写真クリックでモーダルを開く
  photoItems.forEach((item, index) => {
    item.addEventListener('click', () => {
      openModal(index);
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
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  // モーダルを閉じる
  function closeModal() {
    modal.classList.remove('active');
    document.body.style.overflow = '';
  }

  // カウンターを更新
  function updateCounter() {
    modalCounter.textContent = `${currentIndex + 1} / ${totalPhotos}`;
  }

  // 次の写真
  function nextPhoto() {
    currentIndex = (currentIndex + 1) % totalPhotos;
    const img = photoItems[currentIndex].querySelector('img');
    if (img) {
      modalImage.src = img.src;
      modalImage.alt = img.alt || 'Car Photo';
      updateCounter();
    }
  }

  // 前の写真
  function prevPhoto() {
    currentIndex = (currentIndex - 1 + totalPhotos) % totalPhotos;
    const img = photoItems[currentIndex].querySelector('img');
    if (img) {
      modalImage.src = img.src;
      modalImage.alt = img.alt || 'Car Photo';
      updateCounter();
    }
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
  });

  modal.addEventListener('touchend', (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  });

  function handleSwipe() {
    if (touchEndX < touchStartX - 50) {
      // 左スワイプ - 次の写真
      nextPhoto();
    }
    if (touchEndX > touchStartX + 50) {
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
