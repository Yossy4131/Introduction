// 戻るボタンの初期化
function initBackButton() {
  const backButton = document.getElementById('backButton');
  if (backButton) {
    backButton.addEventListener('click', () => {
      window.history.back();
    });
  }
}

// ページ読み込み時に実行
document.addEventListener('DOMContentLoaded', () => {
  initBackButton();
});
