export function securityHeaders(development = false, scriptHashes = []) {
  const scripts = development ? "'unsafe-inline'" : scriptHashes.map(hash => `'${hash}'`).join(" ");
  return {
    "Content-Security-Policy": `default-src 'self'; script-src 'self' ${scripts}${development ? " 'unsafe-eval'" : ""}; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; frame-src 'none'; object-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none';${development ? "" : " upgrade-insecure-requests;"}`,
    "X-Frame-Options": "DENY",
    "X-Content-Type-Options": "nosniff",
    "Referrer-Policy": "strict-origin-when-cross-origin",
    "Permissions-Policy": "camera=(), microphone=(), geolocation=(), payment=(), browsing-topics=()",
    "Strict-Transport-Security": "max-age=31536000",
  };
}
