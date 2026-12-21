// VERSION: 20261221.222958
const ROWS = 5, COLS = 10;
export async function onRequest(context) {
  const { env } = context;
  const now = new Date().toISOString();
  const locks = (await env.DB.prepare('SELECT seat_row, seat_col FROM locks WHERE locked_until > ?1').bind(now).all()).results || [];
  const tickets = (await env.DB.prepare('SELECT seat_row, seat_col FROM tickets WHERE status = ?1').bind('reserved').all()).results || [];
  const matrix = [];
  for (let r = 0; r < ROWS; r++) {
    matrix[r] = [];
    for (let c = 0; c < COLS; c++) matrix[r][c] = 0;
  }
  for (const l of locks) matrix[l.seat_row][l.seat_col] = 1;
  for (const t of tickets) matrix[t.seat_row][t.seat_col] = 2;
  return new Response(JSON.stringify(matrix), { headers: { 'Content-Type': 'application/json' } });
}
