// VERSION: 20261221.214256
const ALLOWED = ['admin@smatichetti.it'];
export async function onRequest(context) {
  const { env, request } = context;
  const url = new URL(request.url);
  if (url.searchParams.get('provider') === 'google') {
    const clientId = env.GOOGLE_CLIENT_ID || 'TUO_GOOGLE_CLIENT_ID';
    const redirect = encodeURIComponent(new URL('/api/callback', url.origin).href);
    const scope = encodeURIComponent('openid email profile');
    const go = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${redirect}&response_type=code&scope=${scope}`;
    return Response.redirect(go, 302);
  }
  if (request.method === 'POST') {
    const { email } = await request.json();
    if (!ALLOWED.includes(email)) return new Response(JSON.stringify({ ok: false, error: 'email non abilitata' }), { status: 403, headers: { 'Content-Type': 'application/json' } });
    return new Response(JSON.stringify({ ok: true }), {
      headers: { 'Content-Type': 'application/json', 'Set-Cookie': `session=${email}; Path=/; HttpOnly; SameSite=Lax; Max-Age=28800` }
    });
  }
  return new Response(JSON.stringify({ ok: false, error: 'metodo non supportato' }), { status: 405, headers: { 'Content-Type': 'application/json' } });
}
