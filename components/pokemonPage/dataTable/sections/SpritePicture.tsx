"use client";

import { useState } from "react";
import Image from "next/image";

export default function SpritePicture({ url }: { url: string | null }) {
  const [loading, setLoading] = useState(true);

  return (
    <div
      className="
        relative
        w-full
        bg-gradient-to-r from-gray-900 via-gray-700 to-gray-600
        sm:flex-1
      "
    >
      {loading && (
        <p className="absolute inset-0 flex items-center justify-center bg-gray-900">
          Loading sprite...
        </p>
      )}

      <Image
        src={url || ""}
        width={300}
        height={300}
        alt="Pokémon picture"
        onLoad={() => setLoading(false)}
        className="mx-auto my-auto"
      />
    </div>
  );
}
