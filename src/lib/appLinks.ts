// Store listings for the Read Talk Pray app.
// The native store listings are not live yet, so both links open the web app.
// When the listings go live, replace these two values with the real URLs.
export const APP_STORE_URL = "/app";
export const PLAY_STORE_URL = "/app";

export const APP_STORE_BADGE =
  "https://eeeprmtermreavivzswn.supabase.co/storage/v1/object/public/STORAGE/readtalkpray/app%20store/app-store.svg";
export const GOOGLE_PLAY_BADGE =
  "https://eeeprmtermreavivzswn.supabase.co/storage/v1/object/public/STORAGE/readtalkpray/app%20store/google-play.svg";

export const APP_TAGLINE = "Read the Bible. Talk about it. Pray together.";

export function isExternalUrl(url: string) {
  return /^https?:\/\//i.test(url);
}
