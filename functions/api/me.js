// VERSION: 20261221.222021
export async function onRequest(context) {
  const cookie = context.request.headers.get('Cookie') || '';
  const match = cookie.match(/session=([^;]+)/);
  return new Response(JSON.stringify({ ok: !!match, email: match ? match[1] : null }), { headers: { 'Content-Type': 'application/json' } });
}
