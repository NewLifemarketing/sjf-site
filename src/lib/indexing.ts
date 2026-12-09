// Keep search engines off review copies (e.g. samantha-joe-fitness.vercel.app) so they don't compete with the real site.
// Indexing is on only when NOINDEX isn't set and, on Vercel, only once the project's production domain is samanthajoefitness.com.
export const NO_INDEX =
  process.env.NOINDEX === '1' ||
  (!!process.env.VERCEL && !(process.env.VERCEL_PROJECT_PRODUCTION_URL ?? '').includes('samanthajoefitness.com'))
