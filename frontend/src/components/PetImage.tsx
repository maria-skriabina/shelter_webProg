"use client";

import Image from "next/image";
import { useState } from "react";

interface PetImageProps {
  imageUrl: string | null;
  name: string;
}

export default function PetImage({
  imageUrl,
  name,
}: PetImageProps) {
  const [failedUrl, setFailedUrl] = useState<string | null>(null);

  if (!imageUrl || failedUrl === imageUrl) {
    return (
      <div className="pet-image image-placeholder">
        <span aria-hidden="true">🐾</span>
        <p>Фото пока нет</p>
      </div>
    );
  }

  return (
    <div className="pet-image">
      <Image
        src={imageUrl}
        alt={name}
        fill
        unoptimized
        onError={() => setFailedUrl(imageUrl)}
      />
    </div>
  );
}