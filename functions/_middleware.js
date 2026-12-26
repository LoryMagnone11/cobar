// VERSION: 20261226.215147
export async function onRequest(context) {
  const { request, next } = context;
  const url = new URL(request.url);
  const isProtected = url.pathname.startsWith('/backend') || url.pathname.startsWith('/api/');
  const open = ['/api/login', '/api/callback', '/api/seats', '/api/allowed-emails', '/api/verify'];
  if (isProtected && !open.includes(url.pathname)) {
    const cookie = request.headers.get('Cookie') || '';
    const match = cookie.match(/session=([^;]+)/);
    if (!match) {
      if (url.pathname.startsWith('/api/')) return new Response(JSON.stringify({ error: 'non autenticato' }), { status: 401, headers: { 'Content-Type': 'application/json' } });
      return Response.redirect('/backend.html', 302);
    }
    context.sessionEmail = match[1];
  }
  return await next();
}
