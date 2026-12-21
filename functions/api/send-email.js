// VERSION: 20261221.214256
export async function onRequest(context) {
  const { env, request } = context;
  const { id } = await request.json();
  const t = await env.DB.prepare('SELECT * FROM tickets WHERE id = ?1').bind(id).first();
  if (!t) return new Response(JSON.stringify({ ok: false, error: 'non trovato' }), { status: 404, headers: { 'Content-Type': 'application/json' } });
  // shortcut: invio email reale richiede un provider esterno (Resend/SendGrid); qui simuliamo l'invio e restituiamo i dati della prenotazione.
  console.log('EMAIL DA INVIARE A', t.email, '| BIGLIETTO', t.ticket_number, '| POSTO', String.fromCharCode(65 + t.seat_row) + (t.seat_col + 1), '| EVENTO', env.EVENT_TITLE, '| DATA', env.EVENT_DATE, '| QR', t.qr_code);
  return new Response(JSON.stringify({ ok: true, message: 'Prenotazione pronta per l\'invio (configura un provider email per spedire realmente).', ticket: t }), { headers: { 'Content-Type': 'application/json' } });
}
