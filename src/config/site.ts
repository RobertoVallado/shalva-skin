// Business details. Values marked PLACEHOLDER must be replaced before launch.
const whatsapp = "5210000000000"; // PLACEHOLDER: international format, digits only
const email = "hola@shalvaskinstudio.com";
const instagram = "shalvaskinstudio";

export const SITE = {
  url: "https://shalvaskinstudio.com",
  brand: { mark: "Shalva", sub: "Skin Studio" },
  name: "Shalva Skin Studio",
  email,
  instagram,
  phone: `+${whatsapp}`,
  formspreeId: "YOUR_FORM_ID", // PLACEHOLDER: create a form at formspree.io
  location: {
    streetAddress: "", // PLACEHOLDER: street and number
    postalCode: "", // PLACEHOLDER
    locality: "Mérida",
    region: "Yucatán",
    regionCode: "MX-YUC",
    country: "MX",
    // PLACEHOLDER: Mérida city centre; replace with the studio's exact coordinates.
    geo: { lat: 20.9674, lng: -89.5926 },
  },
  links: {
    email: `mailto:${email}`,
    instagram: `https://instagram.com/${instagram}`,
    whatsapp: (message: string) => `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`,
  },
} as const;
