import { useState } from "react";
import Logo from "./Logo.jsx";

// Mostra a foto; se o arquivo não existir, cai num bloco rosa com o logo.
export default function ImageSlot({ src, alt, label, className = "" }) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div className={`slot ${className}`} role="img" aria-label={alt}>
        <Logo size={34} />
        {label && <span>{label}</span>}
      </div>
    );
  }

  return (
    <img
      className={className}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  );
}
