export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.hostname === "hibachikingusa.com") {
      url.hostname = "www.hibachikingusa.com";
      return Response.redirect(url.toString(), 301);
    }

    if (url.pathname === "/gift-cards" || url.pathname === "/gift-cards/") {
      url.pathname = "/contact/";
      return Response.redirect(url.toString(), 301);
    }

    const response = await env.ASSETS.fetch(request);

    if (url.hostname.endsWith(".workers.dev")) {
      const headers = new Headers(response.headers);
      headers.set("X-Robots-Tag", "noindex, follow");
      return new Response(response.body, {
        status: response.status,
        statusText: response.statusText,
        headers,
      });
    }

    return response;
  },
};
