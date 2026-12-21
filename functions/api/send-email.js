// VERSION: 20261221.222021
export async function onRequest(context) {
  const { env, request } = context;
  const { id } = await request.json();
  const t = await env.DB.prepare('SELECT * FROM tickets WHERE id = ?1').bind(id).first();
  if (!t) return new Response(JSON.stringify({ ok: false, error: 'non trovato' }), { status: 404, headers: { 'Content-Type': 'application/json' } });

  // Credenziali SMTP esclusivamente da variabili d'ambiente (mai hardcodate)
  const smtpServer = env.SMTP_SERVER;
  const smtpUser = env.SMTP_USER;
  const smtpPass = env.SMTP_PASS;
  const smtpFrom = env.SMTP_FROM || 'noreply@smatichetti.it';

  // shortcut: invio email reale richiede un client SMTP o provider esterno (Resend/SendGrid).
  // Qui si preparano i dati e si logga la configurazione SMTP disponibile.
  console.log('SMTP_CONFIG', { server: smtpServer, user: smtpUser, from: smtpFrom, hasPass: !!smtpPass });
  console.log('EMAIL_DA_INVIARE_A', t.email, '| BIGLIETTO', t.ticket_number, '| POSTO', String.fromCharCode(65 + t.seat_row) + (t.seat_col + 1), '| EVENTO', env.EVENT_TITLE, '| DATA', env.EVENT_DATE, '| QR', t.qr_code);

  return new Response(JSON.stringify({
    ok: true,
    message: 'Prenotazione pronta per l\'invio. Configura SMTP_SERVER, SMTP_USER, SMTP_PASS, SMTP_FROM come variabili d\'ambiente su Cloudflare.',
    ticket: t,
    smtp_configured: !!(smtpServer && smtpUser && smtpPass)
  }), { headers: { 'Content-Type': 'application/json' } });
}
