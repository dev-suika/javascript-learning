async function getUser() {
  return {
    id: 1,
    name: 'Taro',
  };
}

async function showUser() {
  try {
    const user = await getUser();
    console.log('ユーザー名:', user.name);
  } catch (error) {
    console.error('取得失敗:', error);
  }
}

showUser();
