// VERSION: 20261226.210754
export async function onRequest(context) {
  const cookie = context.request.headers.get('Cookie') || '';
  const match = cookie.match(/session=([^;]+)/);
  return new Response(JSON.stringify({ ok: !!match, email: match ? match[1] : null }), { headers: { 'Content-Type': 'application/json' } });
}
