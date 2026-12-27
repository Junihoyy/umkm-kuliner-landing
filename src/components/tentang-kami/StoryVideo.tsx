"use client";

import Image from "next/image";
import { useState } from "react";

// Ganti dengan ID video YouTube aslimu (bagian setelah "v=" pada URL video).
const VIDEO_ID = "GANTI_ID_VIDEO";

export default function StoryVideo() {
  const [playing, setPlaying] = useState(false);

  return (
    <section
      aria-label="Video suasana restoran Lentera Rasa"
      className="relative isolate aspect-[1.4] min-h-[260px] overflow-hidden bg-chocolate sm:aspect-[2] sm:min-h-[360px] lg:aspect-[1678/690] lg:min-h-0"
    >
      {playing ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${VIDEO_ID}?autoplay=1&rel=0`}
          title="Video suasana restoran Lentera Rasa"
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 size-full"
        />
      ) : (
        <>
          <Image
            src="/images/about/about-video-thumbnail.png"
            alt=""
            aria-hidden="true"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-chocolate/65" />

          <button
            type="button"
            onClick={() => setPlaying(true)}
            aria-label="Putar video suasana restoran Lentera Rasa"
            className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-white focus-visible:outline-2 focus-visible:-outline-offset-8 focus-visible:outline-white sm:gap-4"
          >
            <span className="flex size-16 items-center justify-center rounded-full bg-brand-orange shadow-[0_8px_24px_rgba(0,0,0,0.3)] transition duration-300 group-hover:scale-110 sm:size-[84px] lg:size-[108px]">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                className="ml-1 size-4 fill-white sm:size-5 lg:size-6"
              >
                <path d="M7 4.8c0-.7.8-1.1 1.4-.7l11 7.2a.9.9 0 0 1 0 1.5l-11 7.2c-.6.4-1.4 0-1.4-.7V4.8Z" />
              </svg>
            </span>
            <span className="text-sm font-semibold sm:text-base lg:text-lg">
              Tonton Cerita Kami
            </span>
          </button>
        </>
      )}
    </section>
  );
}
