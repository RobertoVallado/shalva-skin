// Business details. Values marked PLACEHOLDER must be replaced before launch.
const whatsapp = "5210000000000"; // PLACEHOLDER: international format, digits only
const email = "hola@shalvaskinstudio.com";
const instagram = "shalvaskinstudio";

export const SITE = {
  brand: { mark: "Shalva", sub: "Skin Studio" },
  name: "Shalva Skin Studio",
  email,
  instagram,
  formspreeId: "YOUR_FORM_ID", // PLACEHOLDER: create a form at formspree.io
  links: {
    email: `mailto:${email}`,
    instagram: `https://instagram.com/${instagram}`,
    whatsapp: (message: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
  },
} as const;
