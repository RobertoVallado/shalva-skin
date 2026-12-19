import hero480 from "../assets/photos/hero-facial-480.webp";
import hero800 from "../assets/photos/hero-facial-800.webp";
import spa480 from "../assets/photos/spa-essentials-480.webp";
import spa800 from "../assets/photos/spa-essentials-800.webp";

// Site photos (WebP, two widths each). Sources and licenses: see README "Photo credits".
export const PHOTOS = {
  hero: {
    sources: [
      { src: hero480, width: 480 },
      { src: hero800, width: 800 },
    ],
    width: 800,
    height: 1067,
    sizes: "(max-width: 760px) 92vw, 380px",
  },
  appointment: {
    sources: [
      { src: spa480, width: 480 },
      { src: spa800, width: 800 },
    ],
    width: 800,
    height: 1000,
    sizes: "(max-width: 980px) 92vw, 420px",
  },
} as const;

export type PhotoId = keyof typeof PHOTOS;
