
/* eslint-disable @next/next/no-img-element */

"use client";

import { useRef } from "react";

type ExpandableProjectImageProps = {
  src: string;
  alt: string;
};

export default function ExpandableProjectImage({
  src,
  alt,
}: ExpandableProjectImageProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  // #region IMAGE VIEWER CONTROLS

  const openImage = () => {
    dialogRef.current?.showModal();
  };

  const closeImage = () => {
    dialogRef.current?.close();
  };

  // #endregion

  return (
    <>
      {/* Original screenshot */}
      <button
        type="button"
        onClick={openImage}
        aria-label={`Expand ${alt}`}
        className="
          group relative block w-full
          cursor-zoom-in rounded-xl
          outline-none focus-visible:ring-2
          focus-visible:ring-cyan-400
        "
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          className="
            block h-auto w-full
            rounded-xl
            transition-all duration-300
          "
        />

        {/* Expand button */}
        <span
          className="
            absolute bottom-4 right-4
            flex h-11 w-11 items-center justify-center
            rounded-xl bg-black/75
            text-white backdrop-blur-md
            opacity-100 transition-all duration-300
            sm:opacity-0 sm:group-hover:opacity-100
            group-focus-visible:opacity-100
          "
        >
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          >
            <path d="M8 3H3v5" />
            <path d="M16 3h5v5" />
            <path d="M21 16v5h-5" />
            <path d="M3 16v5h5" />
          </svg>
        </span>
      </button>

      {/* Expanded image viewer */}
      <dialog
        ref={dialogRef}
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            closeImage();
          }
        }}
        className="
          fixed inset-0 m-auto
          max-h-[96dvh] w-[96vw] max-w-none
          overflow-auto rounded-2xl
          border border-white/10
          bg-[#050A1D] p-4 text-white
          backdrop:bg-black/90
          backdrop:backdrop-blur-md
        "
      >
        {/* Viewer toolbar */}
        <div className="mb-4 flex items-center justify-between gap-4">
          <p className="text-sm text-white/70">
            {alt}
          </p>

          <div className="flex items-center gap-3">
            <a
              href={src}
              target="_blank"
              rel="noopener noreferrer"
              className="
                rounded-lg border border-white/15
                px-4 py-2 text-sm
                transition hover:bg-white/10
              "
            >
              Original Image
            </a>

            <button
              type="button"
              onClick={closeImage}
              aria-label="Close image"
              className="
                flex h-10 w-10 shrink-0
                items-center justify-center
                rounded-full bg-white/10
                text-2xl text-white
                transition hover:bg-white/20
              "
            >
              ×
            </button>
          </div>
        </div>

        {/* Full-size screenshot */}
        <img
          src={src}
          alt={alt}
          className="
            mx-auto block h-auto w-auto
            max-h-[82dvh] max-w-full
            rounded-lg object-contain
          "
        />
      </dialog>
    </>
  );
}
