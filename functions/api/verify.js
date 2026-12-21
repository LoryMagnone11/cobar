// VERSION: 20261221.214256
export async function onRequest(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  const qr = url.searchParams.get('qr');
  const t = await env.DB.prepare('SELECT * FROM tickets WHERE qr_code = ?1').bind(qr).first();
  if (!t) return new Response(JSON.stringify({ ok: false, error: 'non trovato' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  return new Response(JSON.stringify({ ok: true, ticket_number: t.ticket_number, seat: String.fromCharCode(65 + t.seat_row) + (t.seat_col + 1), status: t.status, name: t.surname + ' ' + t.name }), { headers: { 'Content-Type': 'application/json' } });
}
