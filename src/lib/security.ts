// Static Next pages and the fixed theme bootstrap need inline scripts.
// This compatibility baseline is not a strict nonce-based CSP.
export function securityHeaders({ development, indexable }: { development: boolean; indexable: boolean }) {
  const directives = [
    "default-src 'self'",
    "base-uri 'none'",
    "object-src 'none'",
    "frame-ancestors 'none'",
    "frame-src 'none'",
    "form-action 'self' https://formsubmit.co",
    `script-src 'self' 'unsafe-inline'${development ? " 'unsafe-eval'" : ""}`,
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self' data:",
    `connect-src 'self' https://formsubmit.co${development ? " ws: wss:" : ""}`,
    "worker-src 'self' blob:",
  ];
  return [
    { key: "Content-Security-Policy", value: directives.join("; ") },
    { key: "X-Content-Type-Options", value: "nosniff" },
    { key: "X-Frame-Options", value: "DENY" },
    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
    { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=()" },
    ...(!development ? [{ key: "Strict-Transport-Security", value: "max-age=31536000" }] : []),
    ...(!indexable ? [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] : []),
  ];
}
