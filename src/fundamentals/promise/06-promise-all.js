function fetchNews() {
  return Promise.resolve([
    { id: 1, title: '新着ニュース' },
    { id: 2, title: 'イベント開催' },
  ]);
}

function fetchProducts() {
  return Promise.resolve([
    { id: 101, name: '商品A' },
    { id: 102, name: '商品B' },
  ]);
}

async function getData() {
  try {
    const [news, products] = await Promise.all([fetchNews(), fetchProducts()]);
    console.log('ニュース:', news);
    console.log('商品:', products);
  } catch (error) {
    console.error(error);
  }
}

getData();
