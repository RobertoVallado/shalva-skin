// Business details, from the studio's official visuals.
const whatsapp = "529991341180"; // international format, digits only (Mexico +52)
const email = "hola@shalvaskinstudio.com"; // PLACEHOLDER: confirm the studio's email
const instagram = "shalvaskinstudio"; // PLACEHOLDER: confirm the Instagram handle

export const SITE = {
  url: "https://shalvaskinstudio.com",
  brand: { mark: "Shalva", sub: "Skin Studio" },
  name: "Shalva Skin Studio",
  email,
  instagram,
  phone: `+${whatsapp}`,
  phoneDisplay: "999 134 1180",
  formspreeId: "YOUR_FORM_ID", // PLACEHOLDER: create a form at formspree.io
  // Home-service business: no storefront, it serves Mérida and surrounding areas.
  area: {
    locality: "Mérida",
    region: "Yucatán",
    regionCode: "MX-YUC",
    country: "MX",
  },
  links: {
    email: `mailto:${email}`,
    instagram: `https://instagram.com/${instagram}`,
    whatsapp: (message: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
  },
} as const;
