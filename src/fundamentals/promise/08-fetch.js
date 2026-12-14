async function fetchJson(url,{ signal } = {}) {
  const res = await fetch(url,{
    signal: signal
  });

  if (!res.ok) throw new Error(`HTTPエラー: ${res.status}`);

  return await res.json();
}
