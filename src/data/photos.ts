import hero480 from "../assets/photos/hero-facial-480.webp";
import hero800 from "../assets/photos/hero-facial-800.webp";
import about480 from "../assets/photos/about-spa-essentials-480.webp";
import about800 from "../assets/photos/about-spa-essentials-800.webp";

// Site photos (WebP, two widths each). Sources and licenses: see README "Photo credits".
export const PHOTOS = {
  hero: {
    sources: [
      { src: hero480, width: 480 },
      { src: hero800, width: 800 },
    ],
    width: 800,
    height: 1067,
    sizes: "(max-width: 760px) 70vw, 380px",
  },
  about: {
    sources: [
      { src: about480, width: 480 },
      { src: about800, width: 800 },
    ],
    width: 800,
    height: 1000,
    sizes: "(max-width: 760px) 90vw, 420px",
  },
} as const;

export type PhotoId = keyof typeof PHOTOS;
