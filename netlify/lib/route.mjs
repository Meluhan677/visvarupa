// Netlify Functions (v2) call one default handler; the api/ modules export one Web-standard handler per HTTP method
// (Vercel's style). route() picks the method's handler, HEAD falling back to GET.
export function route(mod) {
  const methods = Object.keys(mod).filter((k) => /^[A-Z]+$/.test(k));
  return (request) => {
    const handler = mod[request.method] ?? (request.method === "HEAD" ? mod.GET : undefined);
    if (handler) return handler(request);
    return new Response("Method Not Allowed", { status: 405, headers: { allow: methods.join(", ") } });
  };
}
