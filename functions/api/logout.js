// VERSION: 20261226.213903
export async function onRequest() {
  return new Response(JSON.stringify({ ok: true }), { headers: { 'Content-Type': 'application/json', 'Set-Cookie': 'session=; Path=/; Max-Age=0' } });
}
