import { useTranslation } from "react-i18next";
import { PHOTOS, type PhotoId } from "../../data/photos";

type Props = {
  id: PhotoId;
  className?: string;
  /** Above-the-fold images load eagerly; everything else is lazy. */
  priority?: boolean;
};

/** Responsive, localized-alt photo that fills its (sized) container. */
export default function Photo({ id, className = "", priority = false }: Props) {
  const { t } = useTranslation();
  const { sources, width, height, sizes } = PHOTOS[id];
  const largest = sources[sources.length - 1];

  return (
    <img
      className={className ? `photo ${className}` : "photo"}
      src={largest.src}
      srcSet={sources.map((s) => `${s.src} ${s.width}w`).join(", ")}
      sizes={sizes}
      width={width}
      height={height}
      alt={t(`photos.${id}`)}
      loading={priority ? "eager" : "lazy"}
      decoding={priority ? "sync" : "async"}
      {...(priority ? { fetchpriority: "high" } : {})}
    />
  );
}
