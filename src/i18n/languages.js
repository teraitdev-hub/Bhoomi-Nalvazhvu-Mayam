/**
 * Exact language order requested by the client:
 * 1. English -> 2. Tamil -> 3. Kannada -> 4. Telugu -> 5. Hindi
 * Each entry retains both native script and English name so users can never
 * get trapped if they select an unfamiliar language by mistake.
 */
export const LANGUAGES = [
  { code: 'en', nativeLabel: 'English', englishLabel: 'English', shortCode: 'EN' },
  { code: 'ta', nativeLabel: 'தமிழ்', englishLabel: 'Tamil', shortCode: 'தமிழ்' },
  { code: 'kn', nativeLabel: 'ಕನ್ನಡ', englishLabel: 'Kannada', shortCode: 'ಕನ್ನಡ' },
  { code: 'te', nativeLabel: 'తెలుగు', englishLabel: 'Telugu', shortCode: 'తెలుగు' },
  { code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi', shortCode: 'हिन्दी' },
];

export const DEFAULT_LANGUAGE = 'en';
