Promise.resolve(10)
  .then((value) => {
    console.log('A:', value);
    return value * 2;
  })
  .then((value) => {
    console.log('B:', value);
    throw new Error('失敗');
  })
  .catch((error) => {
    console.log('C:', error.message);
    return 50;
  })
  .then((value) => {
    console.log('D:', value);
    throw new Error('再失敗');
  })
  .then(
    (value) => {
      console.log('E:', value);
    },
    (error) => {
      console.log('F:', error.message);
    },
  )
  .catch((error) => {
    console.log('G:', error.message);
  });
