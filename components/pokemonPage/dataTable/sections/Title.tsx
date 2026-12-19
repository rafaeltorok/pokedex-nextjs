"use client";

import Image from "next/image";
import { useState } from "react";

// Utils
import capitalize from "@/utils/capitalize";

interface TitleProps {
  id: number | undefined;
  name: string | undefined;
  spriteIcon: string | null | undefined;
}

export default function Title({ id, name, spriteIcon }: TitleProps) {
  const [isIconLoading, setIsIconLoading] = useState(true);
  const [iconSrc, setIconSrc] = useState(spriteIcon || "/placeholder.png");

  return (
    <div
      className="
        flex overflow-auto
        items-center
        text-center font-bold
        [-webkit-text-stroke:0.1px_rgb(0_0_0_/_50%)]
        bg-black
        py-4 px-1
        max-w-[300px]
        sm:max-w-[245px] sm:max-h-[90px]
        lg:max-w-[400px] lg:max-h-[100px]
      "
    >
      {/* ID number */}
      <span className="w-2/8 text-xl">{`# ${String(id)}`}</span>

      {/* Pokémon name */}
      <span className="w-5/8 text-2xl overflow-auto scrollbar-none">
        {capitalize(name || "")}
      </span>

      {/* Sprite icon */}
      <span className="w-1/8 w-[50px] h-[50px] relative">
        {isIconLoading && (
          // Display a placeholder skeleton while the icon is loading
          <div
            className="
              absolute
              animate-pulse
              w-[50px] h-[50px]
              bg-gray-600 dark:bg-gray-900
              rounded-xl
            "
          />
        )}
        <Image
          src={iconSrc}
          width={50}
          height={50}
          alt="Pokémon sprite icon"
          onLoad={() => setIsIconLoading(false)}
          onError={() => {
            setIconSrc("/placeholder.png");
            setIsIconLoading(false);
          }}
          className="absolute w-[50px] h-[50px] object-fill"
        />
      </span>
    </div>
  );
}
