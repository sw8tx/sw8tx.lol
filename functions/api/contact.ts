// The current site uses a mailto link. Retire the legacy form endpoint so old
// clients cannot keep using it as a Discord relay or consume verification quota.
// Keep an explicit response instead of falling through to a static HTML page.
export function onRequest() {
  return new Response(JSON.stringify({ error: "contact_form_retired" }), {
    status: 410,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "default-src 'none'; frame-ancestors 'none'",
    },
  });
}
