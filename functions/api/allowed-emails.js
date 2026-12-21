// VERSION: 20261221.224025
export async function onRequest() {
  return new Response(JSON.stringify({ emails: ['admin@SMATickets.it'] }), { headers: { 'Content-Type': 'application/json' } });
}
