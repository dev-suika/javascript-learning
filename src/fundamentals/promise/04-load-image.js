// 想定しているHTML
// <div class="p-hero">
//   <div class="p-hero__image">
//     <img src="/assets/img/hero.jpg" alt="">
//   </div>
//   <p class="p-hero__error" hidden>画像の読み込みに失敗しました</p>
// </div>

function loadImage(src) {
  return new Promise((resolve, reject) => {
    const img = new Image();

    img.onload = () => {
      resolve(img);
    };
    img.onerror = () => {
      reject(new Error("画像の読み込みエラー"));
    };

    img.src = src;
  });
}

async function initHero() {
  const $target = document.querySelector(".p-hero__image img");
  const $error = document.querySelector(".p-hero__error");

  if (!$target || !$error) return;

  try {
    await loadImage($target.src);
    gsap.to($target, {
      opacity: 1,
      duration: 1,
    });
  } catch (error) {
    $error.hidden = false;
    console.error(error);
  }
}

async function renderImage(src,container) {
  if(!container) return;

  container.classList.add('is-loading');
  container.textContent = '読み込み中';
  
  try {
    const img = await loadImage(src);
    container.replaceChildren(img);
  } catch(error) {
    console.error(error);
    container.textContent = '画像の読み込みに失敗しました';
  } finally {
    container.classList.remove('is-loading');
  }
}
