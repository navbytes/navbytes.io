interface Env {
  ASSETS: {
    fetch(request: Request): Promise<Response>;
  };
}

const SECURITY_HEADERS: Record<string, string> = {
  "Strict-Transport-Security": "max-age=31536000; includeSubDomains; preload",
  "X-Content-Type-Options": "nosniff",
  "X-Frame-Options": "DENY",
  "Referrer-Policy": "strict-origin-when-cross-origin",
  "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
  "Content-Security-Policy": [
    "default-src 'self'",
    "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
    "font-src 'self' https://fonts.gstatic.com",
    "img-src 'self' data:",
    "script-src 'self' 'unsafe-inline' https://static.cloudflareinsights.com",
    "connect-src 'self' https://cloudflareinsights.com",
    "base-uri 'self'",
    "form-action 'none'",
    "frame-ancestors 'none'",
  ].join("; "),
};

function cacheControlFor(pathname: string): string {
  if (
    pathname.startsWith("/icons/") ||
    pathname === "/og.png" ||
    pathname === "/favicon.svg" ||
    pathname === "/favicon-96.png" ||
    pathname === "/apple-touch-icon.png"
  ) {
    return "public, max-age=604800, stale-while-revalidate=2592000";
  }
  return "public, max-age=3600, stale-while-revalidate=86400";
}

function withHeaders(response: Response, pathname: string, status?: number): Response {
  const headers = new Headers(response.headers);
  for (const [key, value] of Object.entries(SECURITY_HEADERS)) {
    headers.set(key, value);
  }
  headers.set("Cache-Control", cacheControlFor(pathname));
  return new Response(response.body, {
    status: status ?? response.status,
    statusText: response.statusText,
    headers,
  });
}

export async function handleRequest(request: Request, env: Env): Promise<Response> {
  const url = new URL(request.url);

  if (url.hostname === "www.navbytes.io") {
    url.hostname = "navbytes.io";
    url.protocol = "https:";
    return Response.redirect(url.toString(), 301);
  }

  if (url.pathname.length > 1 && url.pathname.endsWith("/")) {
    url.pathname = url.pathname.slice(0, -1);
    return Response.redirect(url.toString(), 301);
  }

  if (request.method !== "GET" && request.method !== "HEAD") {
    return new Response("Method Not Allowed", {
      status: 405,
      headers: { Allow: "GET, HEAD" },
    });
  }

  const assetResponse = await env.ASSETS.fetch(request);
  if (assetResponse.status !== 404) {
    return withHeaders(assetResponse, url.pathname);
  }

  const notFoundUrl = new URL("/404.html", url.origin);
  const notFoundResponse = await env.ASSETS.fetch(new Request(notFoundUrl.toString(), request));
  return withHeaders(notFoundResponse, "/404.html", 404);
}

export default {
  fetch: handleRequest,
};
