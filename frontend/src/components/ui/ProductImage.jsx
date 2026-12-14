import { useState } from "react";

<<<<<<< HEAD
function ProductImage({ src, fallbackSrc = null, alt, className = "", loading = "lazy" }) {
  const [failedSrc, setFailedSrc] = useState(null);
  const displayedSrc = failedSrc === src ? fallbackSrc : src;

  if (!displayedSrc || (fallbackSrc && failedSrc === fallbackSrc)) {
=======
function ProductImage({ src, alt, className = "", loading = "lazy" }) {
  const [failedSrc, setFailedSrc] = useState(null);

  if (!src || failedSrc === src) {
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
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
<<<<<<< HEAD
      src={displayedSrc}
      alt={alt}
      onError={() => setFailedSrc(displayedSrc)}
=======
      src={src}
      alt={alt}
      onError={() => setFailedSrc(src)}
>>>>>>> 43bdd1232aafbe29e0509410195fa38d38530d15
      loading={loading}
      className={`object-cover ${className}`}
    />
  );
}

export default ProductImage;
