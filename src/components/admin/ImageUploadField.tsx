"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

export function ImageUploadField({ currentPreview }: { currentPreview: string | null }) {
  const [preview, setPreview] = useState(currentPreview);
  const objectUrl = useRef<string | null>(null);

  useEffect(
    () => () => {
      if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
    },
    [],
  );

  return (
    <>
      <input
        accept="image/jpeg,image/png,image/webp,image/avif"
        className="admin-input"
        id="content-cover-image"
        name="cover_image"
        onChange={(event) => {
          if (objectUrl.current) URL.revokeObjectURL(objectUrl.current);
          const file = event.currentTarget.files?.[0];
          objectUrl.current = file ? URL.createObjectURL(file) : null;
          setPreview(objectUrl.current ?? currentPreview);
        }}
        type="file"
      />
      {preview && (
        <Image
          alt="Post cover preview"
          className="admin-image-preview"
          height={240}
          src={preview}
          unoptimized
          width={480}
        />
      )}
    </>
  );
}
