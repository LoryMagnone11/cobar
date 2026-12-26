// VERSION: 20261226.213903
export async function onRequest(context) {
  const { env, request } = context;
  const { row, col } = await request.json();
  await env.DB.prepare('DELETE FROM locks WHERE seat_row = ?1 AND seat_col = ?2').bind(row, col).run();
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json' } });
}
