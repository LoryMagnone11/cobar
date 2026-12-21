// VERSION: 20261221.222734
export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);
  const email = url.searchParams.get('email') || 'admin@SMATickets.it';
  return Response.redirect(`/backend.html?login=${email}`, 302);
}
