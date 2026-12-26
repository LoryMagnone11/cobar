// VERSION: 20261226.211822
export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const email = url.searchParams.get('email') || 'admin@SMATickets.it';
  return Response.redirect(`/backend.html?login=${email}`, 302);
}
