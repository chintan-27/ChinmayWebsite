import { useState } from "react";

export default function Photo({ image, alt = "", className = "", priority = false, eager = false, sizes }) {
  const [failedUrl, setFailedUrl] = useState(null);
  if (!image) return null;

  const canLoad = failedUrl !== image.url;

  return (
    <span
      className={`photo ${className}`}
      style={{
        "--photo-ratio": `${image.width} / ${image.height}`,
        "--photo-preview": `url(data:image/webp;base64,${image.preview})`,
      }}
      role={!canLoad && alt ? "img" : undefined}
      aria-label={!canLoad && alt ? alt : undefined}
    >
      {canLoad && (
        <img
          src={image.url}
          srcSet={image.smallUrl ? `${image.smallUrl} 600w, ${image.url} ${image.width}w` : undefined}
          sizes={image.smallUrl ? sizes : undefined}
          width={image.width}
          height={image.height}
          alt={alt}
          loading={priority || eager ? "eager" : "lazy"}
          fetchPriority={priority ? "high" : undefined}
          decoding={priority ? "auto" : "async"}
          onError={() => setFailedUrl(image.url)}
        />
      )}
    </span>
  );
}
