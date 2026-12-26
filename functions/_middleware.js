const APEX = 'shawilliams.com';
const STAGING = 'astro-shawilliams-staging.pages.dev';

export async function onRequest(context) {
  const url = new URL(context.request.url);
  const host = url.hostname.toLowerCase();

  // Staging stays reachable, but out of search results.
  if (host === STAGING || host.endsWith(`.${STAGING}`)) {
    const response = await context.next();
    const staged = new Response(response.body, response);
    staged.headers.set('X-Robots-Tag', 'noindex');
    return staged;
  }

  const duplicate = host === `www.${APEX}` || host.endsWith('.pages.dev');

  if (!duplicate) return context.next();

  url.protocol = 'https:';
  url.hostname = APEX;
  url.port = '';
  return Response.redirect(url.toString(), 301);
}
