// VERSION: 20261221.214256
export async function onRequest() {
  return new Response(JSON.stringify({ emails: ['admin@smatichetti.it'] }), { headers: { 'Content-Type': 'application/json' } });
}
