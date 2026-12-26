// VERSION: 20261226.211822
const authBox = document.getElementById('authBox');
const appBox = document.getElementById('appBox');
const userEl = document.getElementById('user');
const emailsEl = document.getElementById('emails');
const grid = document.getElementById('grid');
const tbody = document.getElementById('ticketsBody');
const btnGoogle = document.getElementById('btnGoogle');
const btnDevLogin = document.getElementById('btnDevLogin');
const inpEmail = document.getElementById('inpEmail');
const btnLogout = document.getElementById('btnLogout');
const inpQr = document.getElementById('inpQr');
const btnCheckin = document.getElementById('btnCheckin');
const qrMsg = document.getElementById('qrMsg');

async function api(path, opts = {}) {
  const r = await fetch('/api/' + path, { headers: { 'Content-Type': 'application/json' }, ...opts });
  return r.json();
}
async function loadData() {
  const [seats, tickets] = await Promise.all([api('seats'), api('tickets')]);
  renderSeats(seats);
  renderTickets(tickets);
}
function renderSeats(seats) {
  grid.innerHTML = '';
  seats.forEach((row, r) => {
    row.forEach((s, c) => {
      const b = document.createElement('button');
      b.className = 'seat ' + (s === 0 ? 'free' : s === 1 ? 'locked' : s === 2 ? 'reserved' : 'free');
      b.dataset.r = r; b.dataset.c = c;
      b.textContent = `${String.fromCharCode(65 + r)}${c + 1}`;
      b.onclick = () => toggle(r, c);
      grid.appendChild(b);
    });
  });
}
let sel = [];
function toggle(r, c) {
  const i = sel.findIndex(x => x.r === r && x.c === c);
  if (i >= 0) sel.splice(i, 1); else sel.push({ r, c });
  renderSeatsSeats();
}
function renderSeatsSeats() {
  const btns = grid.querySelectorAll('.seat');
  btns.forEach(b => {
    const r = +b.dataset.r, c = +b.dataset.c;
    b.classList.toggle('selected', sel.some(x => x.r === r && x.c === c));
  });
}
async function action(path) {
  for (const s of sel) await fetch('/api/' + path, { method: 'POST', body: JSON.stringify({ row: s.r, col: s.c }) });
  sel = []; loadData();
}
document.getElementById('btnRelease').onclick = () => action('release');
document.getElementById('btnReserve').onclick = () => action('reserve');

async function renderTickets(tickets) {
  tbody.innerHTML = '';
  for (const t of tickets) {
    const tr = document.createElement('tr');
    tr.innerHTML = `<td>${t.ticket_number}</td><td>${String.fromCharCode(65 + t.seat_row)}${t.seat_col + 1}</td><td>${t.surname} ${t.name}</td><td>${t.status}</td><td></td>`;
    const td = tr.children[4];
    if (t.status === 'reserved') {
      const bSend = document.createElement('button'); bSend.textContent = 'Invia mail'; bSend.className = 'secondary';
      bSend.onclick = () => fetch('/api/send-email', { method: 'POST', body: JSON.stringify({ id: t.id }) });
      const bCancel = document.createElement('button'); bCancel.textContent = 'Annulla'; bCancel.className = 'secondary';
      bCancel.onclick = () => fetch('/api/book', { method: 'DELETE', body: JSON.stringify({ id: t.id }) });
      td.appendChild(bSend); td.appendChild(document.createTextNode(' ')); td.appendChild(bCancel);
    }
    tbody.appendChild(tr);
  }
}
btnCheckin.onclick = async () => {
  const r = await fetch('/api/checkin', { method: 'POST', body: JSON.stringify({ qr: inpQr.value }) });
  const j = await r.json();
  qrMsg.textContent = j.message || 'Fatto'; qrMsg.className = 'flash ' + (j.ok ? 'ok' : 'error');
  loadData();
};
btnLogout.onclick = async () => { await api('logout', { method: 'POST' }); location.reload(); };
btnDevLogin.onclick = async () => {
  const r = await fetch('/api/login', { method: 'POST', body: JSON.stringify({ email: inpEmail.value }) });
  const j = await r.json();
  if (j.ok) { authBox.style.display = 'none'; appBox.style.display = 'block'; userEl.textContent = inpEmail.value; loadData(); }
  else { document.getElementById('flash').textContent = j.error || 'Accesso negato'; document.getElementById('flash').className = 'flash error'; }
};
btnGoogle.onclick = () => { location.href = '/api/login?provider=google'; };

(async () => {
  const j = await api('allowed-emails');
  emailsEl.textContent = (j.emails || []).join(', ');
  const me = await api('me');
  if (me.ok) { authBox.style.display = 'none'; appBox.style.display = 'block'; userEl.textContent = me.email; loadData(); }
})();
