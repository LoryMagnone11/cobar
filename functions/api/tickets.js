// VERSION: 20261226.211822
export async function onRequest(context) {
  const { env } = context;
  const tickets = (await env.DB.prepare('SELECT * FROM tickets ORDER BY created_at DESC').all()).results || [];
  return new Response(JSON.stringify(tickets), { headers: { 'Content-Type': 'application/json' } });
}
