// VERSION: 20261226.214934
export async function onRequest(context) {
  const { env, request } = context;
  const { row, col } = await request.json();
  const until = new Date(Date.now() + 15 * 60 * 1000).toISOString();
  const exists = await env.DB.prepare('SELECT 1 FROM locks WHERE seat_row = ?1 AND seat_col = ?2').bind(row, col).first();
  if (exists) return new Response(JSON.stringify({ ok: false, error: 'già bloccato' }), { status: 409, headers: { 'Content-Type': 'application/json' } });
  await env.DB.prepare('INSERT INTO locks (seat_row, seat_col, locked_until) VALUES (?1, ?2, ?3)').bind(row, col, until).run();
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
}
