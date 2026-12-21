// Drafts show in `astro dev` and in builds run with SHOW_DRAFTS=1 (the review preview).
// A plain production build (`npm run build`, `npm run deploy`) leaves them out.
export const showDrafts = import.meta.env.DEV || process.env.SHOW_DRAFTS === '1';
