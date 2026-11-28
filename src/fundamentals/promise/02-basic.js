function init(isSuccess) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (isSuccess) {
        console.log('初期化完了');
        resolve('処理開始');
      } else {
        reject(new Error('初期化失敗'));
      }
    }, 1000);
  });
}

init(false)
  .then((message) => {
    console.log(message);
  })
  .catch((error) => {
    console.error(error);
  });
