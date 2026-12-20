import settings from "./settings.json";

/**
 * Business details. Edit values in settings.json (phone, email, Instagram, FormSubmit alias,
 * areas served, hours). Empty email/instagram are hidden on the site and in search data.
 */
const { phone, email, instagram } = settings;

export const SITE = {
  /** Public URL, no trailing slash. VITE_SITE_URL (set at build time) overrides settings.json. */
  url: (import.meta.env.VITE_SITE_URL || settings.siteUrl).replace(/\/$/, ""),
  name: settings.businessName,
  phone: `+${phone.whatsapp}`,
  phoneDisplay: phone.display,
  email: email || null,
  instagram: instagram || null,
  /**
   * Contact form endpoint (FormSubmit, no account). It delivers to the email, or to the random
   * alias FormSubmit sends after the first message is confirmed, which keeps the address private.
   */
  formEndpoint:
    settings.formsubmitAlias || email ? `https://formsubmit.co/ajax/${settings.formsubmitAlias || email}` : null,
  areasServed: settings.areasServed,
  region: { name: "Yucatán", code: "MX-YUC", country: "MX" },
  links: {
    email: email ? `mailto:${email}` : null,
    instagram: instagram ? `https://instagram.com/${instagram.replace(/^@/, "")}` : null,
    whatsapp: (message: string) => `https://wa.me/${phone.whatsapp}?text=${encodeURIComponent(message)}`,
  },
};
