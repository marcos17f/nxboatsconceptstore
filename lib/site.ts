// Endereço público do site. Defina NEXT_PUBLIC_SITE_URL no deploy (ex.: https://nxboatsconceptstore.com.br).
// Sem isso, links de prévia (Open Graph), sitemap e robots apontam para localhost.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
