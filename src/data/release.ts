// Preview/local builds stay unindexed. The owner's manual release package opts in.
export const indexSite = process.env.PUBLIC_INDEX_SITE === 'true'
  || (process.env.PUBLIC_INDEX_SITE !== 'false' && process.env.VERCEL_ENV === 'production');
