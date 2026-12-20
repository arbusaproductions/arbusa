// A 304 has no HTML body from which the Worker can compute CSP script hashes.
// Always obtain the complete document and its matching policy for navigations.
export function documentRequest(request) {
  if (request.headers.get("rsc") === "1" ||
      !request.headers.get("accept")?.includes("text/html")) return request;
  const headers = new Headers(request.headers);
  headers.delete("if-none-match");
  headers.delete("if-modified-since");
  return new Request(request, { headers });
}
