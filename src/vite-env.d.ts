/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Public site URL for this build; overrides settings.json siteUrl (e.g. a temporary GitHub Pages URL). */
  readonly VITE_SITE_URL?: string;
}
