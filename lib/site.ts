/** Production origin. Vercel sets this to the custom domain once one is attached, so
 *  canonicals, the sitemap, and share images follow a domain change on the next deploy. */
export const SITE_URL = process.env.VERCEL_PROJECT_PRODUCTION_URL
  ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  : "http://localhost:3000";

export const caseUrl = (slug: string) => `/work/${slug}`;
