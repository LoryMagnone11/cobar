// VERSION: 20261221.222021
export async function onRequest(context) {
  const { env, request, sessionEmail } = context;
  const { row, col, name = 'Backend', surname = 'Prenotazione', email = sessionEmail, phone = '-' } = await request.json();
  const ticket = 'SMAT-' + Date.now();
  await env.DB.prepare('DELETE FROM locks WHERE seat_row = ?1 AND seat_col = ?2').bind(row, col).run();
  await env.DB.prepare('INSERT INTO tickets (ticket_number, seat_row, seat_col, name, surname, email, phone, status, qr_code) VALUES (?1,?2,?3,?4,?5,?6,?7,?8,?9)').bind(ticket, row, col, name, surname, email, phone, 'reserved', ticket).run();
  return new Response(JSON.stringify({ ok: true, ticket_number: ticket }), { headers: { 'Content-Type': 'application/json' } });
}
