// VERSION: 20261226.214934
const grid = document.getElementById('grid');
const msg = document.getElementById('msg');
const btnLock = document.getElementById('btnLock');
const btnCheckout = document.getElementById('btnCheckout');
let seats = [];
let selected = [];

async function load() {
  const r = await fetch('/api/seats');
  seats = await r.json();
  render();
}
function render() {
  grid.innerHTML = '';
  seats.forEach((row, rIdx) => {
    row.forEach((s, cIdx) => {
      const b = document.createElement('button');
      b.className = 'seat ' + (s === 0 ? 'free' : s === 1 ? 'locked' : s === 2 ? 'reserved' : 'free');
      b.dataset.r = rIdx; b.dataset.c = cIdx;
      b.textContent = `${String.fromCharCode(65 + rIdx)}${cIdx + 1}`;
      b.onclick = () => toggle(rIdx, cIdx);
      grid.appendChild(b);
    });
  });
}
function toggle(r, c) {
  const i = selected.findIndex(x => x.r === r && x.c === c);
  if (i >= 0) selected.splice(i, 1);
  else selected.push({ r, c });
  render();
  btnLock.disabled = selected.length === 0;
  btnCheckout.disabled = selected.length === 0;
}
btnLock.onclick = async () => {
  for (const s of selected) await fetch('/api/lock', { method: 'POST', body: JSON.stringify({ row: s.r, col: s.c }) });
  selected = []; render(); await load();
  btnLock.disabled = true; btnCheckout.disabled = true;
};
btnCheckout.onclick = async () => {
  localStorage.setItem('checkoutSeats', JSON.stringify(selected));
  location.href = '/checkout.html';
};
load();
