let isReady = false;

function init() {
  isReady = true;
  console.log('初期化完了');

  Promise.resolve().then(() => {
    if (isReady) {
      console.log('処理開始');
    } else {
      console.log('まだ準備できていません');
    }
  });
}

init();
