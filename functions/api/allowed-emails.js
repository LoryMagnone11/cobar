// VERSION: 20261221.222021
export async function onRequest() {
  return new Response(JSON.stringify({ emails: ['admin@smatichetti.it'] }), { headers: { 'Content-Type': 'application/json' } });
}
