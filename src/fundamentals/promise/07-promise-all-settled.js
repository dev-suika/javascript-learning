function fetchAllNews() {
  return Promise.resolve([
    { id: 1, title: '新着ニュース' },
    { id: 2, title: 'イベント開催' },
  ]);
}

function fetchAllProducts() {
  return Promise.reject(new Error('商品取得失敗'));
}

async function promiseAllSettledInit() {
  const [newsResult, productsResult] = await Promise.allSettled([
    fetchAllNews(),
    fetchAllProducts(),
  ]);

  if (newsResult.status === 'fulfilled') {
    console.log('ニュース:', newsResult.value);
  } else {
    console.error('ニュースエラー:', newsResult.reason);
  }

  if (productsResult.status === 'fulfilled') {
    console.log('商品:', productsResult.value);
  } else {
    console.error('商品エラー:', productsResult.reason);
  }
}

promiseAllSettledInit();
