// VERSION: 20261221.224025
export async function onRequest(context) {
  const { env, request } = context;
  if (request.method === 'DELETE') {
    const { id } = await request.json();
    await env.DB.prepare('DELETE FROM tickets WHERE id = ?1 AND status = ?2').bind(id, 'reserved').run();
    return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
  }
  const { seats, name, surname, email, phone } = await request.json();
  const out = [];
  for (const s of seats) {
    const ticket = 'SMAT-' + Date.now() + '-' + Math.floor(Math.random() * 1000);
    await env.DB.prepare('DELETE FROM locks WHERE seat_row = ?1 AND seat_col = ?2').bind(s.row, s.col).run();
    await env.DB.prepare('INSERT INTO tickets (ticket_number, seat_row, seat_col, name, surname, email, phone, status, qr_code) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9)').bind(ticket, s.row, s.col, name, surname, email, phone, 'reserved', ticket).run();
    out.push({ ticket_number: ticket, row: s.row, col: s.col, qr: ticket });
  }
  return new Response(JSON.stringify({ ok: true, tickets: out }), { headers: { 'Content-Type': 'application/json' } });
}
