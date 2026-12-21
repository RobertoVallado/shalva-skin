import settings from "./settings.json";

/**
 * Business details. Edit values in settings.json (phone, email, Instagram, Web3Forms key,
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
   * Contact form key (Web3Forms, no account). Request it at web3forms.com with the business email;
   * messages are delivered to that email. The key is public by design. Empty: the form shows its error.
   */
  formKey: settings.web3formsKey || null,
  areasServed: settings.areasServed,
  region: { name: "Yucatán", code: "MX-YUC", country: "MX" },
  links: {
    email: email ? `mailto:${email}` : null,
    instagram: instagram ? `https://instagram.com/${instagram.replace(/^@/, "")}` : null,
    whatsapp: (message: string) => `https://wa.me/${phone.whatsapp}?text=${encodeURIComponent(message)}`,
  },
};
