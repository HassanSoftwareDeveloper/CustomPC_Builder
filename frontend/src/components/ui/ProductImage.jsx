import { useState } from "react";

function ProductImage({ src, fallbackSrc = null, alt, className = "", loading = "lazy" }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const displayedSrc = failedSrc === src ? fallbackSrc : src;

  if (!displayedSrc || (fallbackSrc && failedSrc === fallbackSrc)) {
    return (
      <div
        className={`flex items-center justify-center bg-bg text-sm text-muted ${className}`}
      >
        No photo
      </div>
    );
  }

  return (
    <img
      src={displayedSrc}
      alt={alt}
      onError={() => setFailedSrc(displayedSrc)}
      loading={loading}
      className={`object-cover ${className}`}
    />
  );
}

export default ProductImage;
