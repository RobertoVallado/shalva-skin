// Business details — replace the placeholders before going live.
export const SITE = {
  name: "Shalva Skin Studio",
  url: "https://shalvaskinstudio.com",
  // International format, digits only (used for wa.me links). PLACEHOLDER.
  whatsapp: "5210000000000",
  phoneDisplay: "+52 000 000 0000",
  email: "hola@shalvaskinstudio.com",
  instagram: "shalvaskinstudio",
  // Formspree form id (https://formspree.io). PLACEHOLDER — create one for this site.
  formspreeId: "YOUR_FORM_ID",
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
