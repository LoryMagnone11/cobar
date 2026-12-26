// VERSION: 20261226.214934
export async function onRequest() {
  return new Response(JSON.stringify({ emails: ['admin@SMATickets.it'] }), { headers: { 'Content-Type': 'application/json' } });
}
