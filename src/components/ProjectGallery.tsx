import { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  ChevronLeft,
  ChevronRight,
  X,
  ZoomIn,
  ZoomOut,
  RotateCcw,
} from 'lucide-react';
import type {
  ProjectItem,
  ProjectScreenshot,
} from '../data/portfolioData';

const controlClass =
  'inline-flex items-center justify-center gap-1 rounded-xl border border-white/20 bg-slate-900 px-3 py-2 text-sm text-white disabled:opacity-40 cursor-pointer';

function ImageLightbox({
  images,
  initialIndex,
  title,
  onClose,
}: {
  images: ProjectScreenshot[];
  initialIndex: number;
  title: string;
  onClose: () => void;
}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);

  const gestureRef = useRef<{
    x: number;
    y: number;
    left: number;
    top: number;
  } | null>(null);

  const [index, setIndex] = useState(initialIndex);
  const [zoom, setZoom] = useState(1);
  const image = images[index];

  useEffect(() => {
    const previousFocus = document.activeElement as HTMLElement | null;
    const dialog = dialogRef.current;

    dialog?.showModal();
    closeRef.current?.focus();

    return () => {
      dialog?.close();
      previousFocus?.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollLeft = 0;
      viewportRef.current.scrollTop = 0;
    }
  }, [index, zoom]);

  const move = (delta: number) => {
    setIndex((value) =>
      (value + delta + images.length) % images.length
    );
    setZoom(1);
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      data-project-lightbox
      aria-label={`${title} image viewer`}
      aria-modal="true"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onKeyDown={(event) => {
        event.stopPropagation();

        if (event.key === 'Escape') {
          event.preventDefault();
          onClose();
        }

        if (event.key === 'ArrowLeft') {
          event.preventDefault();
          move(-1);
        }

        if (event.key === 'ArrowRight') {
          event.preventDefault();
          move(1);
        }

        if (event.key === '+' || event.key === '=') {
          event.preventDefault();
          setZoom((value) => Math.min(3, value + 0.5));
        }

        if (event.key === '-') {
          event.preventDefault();
          setZoom((value) => Math.max(1, value - 0.5));
        }

        if (event.key === '0') {
          event.preventDefault();
          setZoom(1);
        }
      }}
      className="fixed inset-0 m-0 h-[100dvh] w-screen max-h-none max-w-none border-0 bg-[#080B12] p-0 text-white backdrop:bg-black/90 open:flex open:flex-col"
    >
      <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/15 p-3 sm:px-6">
        <p className="min-w-0 text-sm font-mono">
          {title} · {index + 1} / {images.length}
        </p>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            aria-label="Zoom out"
            disabled={zoom === 1}
            className={controlClass}
            onClick={() =>
              setZoom((value) => Math.max(1, value - 0.5))
            }
          >
            <ZoomOut size={18} />
          </button>

          <button
            type="button"
            aria-label="Reset zoom"
            className={controlClass}
            onClick={() => setZoom(1)}
          >
            <RotateCcw size={16} />
            {Math.round(zoom * 100)}%
          </button>

          <button
            type="button"
            aria-label="Zoom in"
            disabled={zoom === 3}
            className={controlClass}
            onClick={() =>
              setZoom((value) => Math.min(3, value + 0.5))
            }
          >
            <ZoomIn size={18} />
          </button>

          <button
            ref={closeRef}
            type="button"
            aria-label="Close image viewer"
            className={controlClass}
            onClick={onClose}
          >
            <X size={18} />
            Close
          </button>
        </div>
      </div>

      <div
        ref={viewportRef}
        data-lenis-prevent
        className="min-h-0 flex-1 overflow-auto overscroll-contain"
        style={{
          touchAction: zoom > 1 ? 'none' : 'pan-y',
          cursor: zoom > 1 ? 'grab' : 'default',
        }}
        onPointerDown={(event) => {
          if (
            event.pointerType === 'mouse' &&
            event.button !== 0
          ) {
            return;
          }

          gestureRef.current = {
            x: event.clientX,
            y: event.clientY,
            left: event.currentTarget.scrollLeft,
            top: event.currentTarget.scrollTop,
          };

          try {
            event.currentTarget.setPointerCapture(event.pointerId);
          } catch {
            // Ignore synthetic events without active pointer capture
          }
        }}
        onPointerMove={(event) => {
          const gesture = gestureRef.current;

          if (!gesture || zoom === 1) return;

          event.currentTarget.scrollLeft =
            gesture.left + gesture.x - event.clientX;

          event.currentTarget.scrollTop =
            gesture.top + gesture.y - event.clientY;
        }}
        onPointerUp={(event) => {
          const gesture = gestureRef.current;
          gestureRef.current = null;

          try {
            if (
              event.currentTarget.hasPointerCapture(event.pointerId)
            ) {
              event.currentTarget.releasePointerCapture(
                event.pointerId,
              );
            }
          } catch {
            // Ignore synthetic release errors
          }

          if (!gesture || zoom > 1 || images.length < 2) return;

          const dx = event.clientX - gesture.x;
          const dy = event.clientY - gesture.y;

          if (Math.abs(dx) > 50 && Math.abs(dy) < 70) {
            move(dx < 0 ? 1 : -1);
          }
        }}
        onPointerCancel={() => {
          gestureRef.current = null;
        }}
      >
        <div
          style={{
            width: `${zoom * 100}%`,
            height: `${zoom * 100}%`,
          }}
          className="p-3 sm:p-6"
        >
          <img
            src={image.src}
            alt={image.alt ?? image.caption}
            draggable={false}
            className="h-full w-full select-none object-contain"
          />
        </div>
      </div>

      <div className="shrink-0 space-y-2 border-t border-white/15 p-3 sm:px-6">
        <p
          className="text-center text-xs text-slate-300"
          aria-live="polite"
        >
          {image.caption}
        </p>

        {images.length > 1 && (
          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous image"
              className={controlClass}
              onClick={() => move(-1)}
            >
              <ChevronLeft size={18} />
              Previous
            </button>

            <span
              className="text-xs font-mono"
              aria-live="polite"
            >
              {index + 1} / {images.length}
            </span>

            <button
              type="button"
              aria-label="Next image"
              className={controlClass}
              onClick={() => move(1)}
            >
              Next
              <ChevronRight size={18} />
            </button>
          </div>
        )}

        <p className="text-center text-[11px] text-slate-400">
          Arrow keys or swipe to navigate · +/− to zoom · drag
          to pan when zoomed · Esc to close
        </p>
      </div>
    </dialog>,
    document.body,
  );
}

export function ProjectGallery({
  project,
}: {
  project: ProjectItem;
}) {
  const images = project.screenshots ?? [];
  const [featured, setFeatured] = useState(0);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const thumbnailRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const strip = thumbnailRef.current;

    const selected =
      strip?.querySelector<HTMLElement>('[aria-pressed="true"]');

    if (strip && selected) {
      strip.scrollLeft +=
        selected.getBoundingClientRect().left -
        strip.getBoundingClientRect().left -
        strip.clientWidth / 2 +
        selected.clientWidth / 2;
    }
  }, [featured]);

  if (!images.length) return null;

  const renderImage = (
    shot: ProjectScreenshot,
    index: number,
  ) => (
    <figure
      key={shot.src}
      className="rounded-2xl border border-slate-200 bg-white p-3 dark:border-white/15 dark:bg-[#131B29]"
      style={{
        boxShadow: `0 12px 35px -25px ${project.accent.primaryGlow}`,
      }}
    >
      <button
        type="button"
        onClick={() => setOpenIndex(index)}
        aria-label={`Open ${project.title} image ${index + 1}`}
        className="block w-full cursor-zoom-in rounded-xl focus-visible:outline-2 focus-visible:outline-cyan-500"
      >
        <img
          src={shot.src}
          alt={shot.alt ?? shot.caption}
          loading="lazy"
          decoding="async"
          className="h-[22rem] w-full rounded-xl bg-slate-100 object-contain dark:bg-[#080B12] sm:h-[28rem]"
        />
      </button>

      <figcaption className="mt-3 text-xs leading-relaxed text-slate-600 dark:text-slate-300">
        {shot.caption}
      </figcaption>
    </figure>
  );

  return (
    <div className="space-y-4">
      {project.id === 'quantum-kernel-phishing' && (
        <p className="rounded-xl border border-violet-400/40 bg-violet-500/10 p-4 text-sm text-violet-800 dark:text-violet-200">
          Conceptual dashboard previews. These illustrative
          mockups do not show measured model predictions or
          independently verified risk scores.
        </p>
      )}

      {images.length <= 3 ? (
        <div
          className={
            images.length === 1
              ? 'mx-auto max-w-3xl'
              : images.length === 2
                ? 'grid grid-cols-1 gap-4 md:grid-cols-2'
                : 'grid grid-cols-1 gap-4 md:grid-cols-3'
          }
        >
          {images.map(renderImage)}
        </div>
      ) : (
        <div className="space-y-4">
          {renderImage(images[featured], featured)}

          <div className="flex items-center justify-center gap-4">
            <button
              type="button"
              aria-label="Previous gallery image"
              className={controlClass}
              onClick={() =>
                setFeatured(
                  (value) =>
                    (value - 1 + images.length) % images.length,
                )
              }
            >
              <ChevronLeft size={18} />
            </button>

            <span
              className="text-xs font-mono"
              aria-live="polite"
            >
              {featured + 1} / {images.length}
            </span>

            <button
              type="button"
              aria-label="Next gallery image"
              className={controlClass}
              onClick={() =>
                setFeatured(
                  (value) => (value + 1) % images.length,
                )
              }
            >
              <ChevronRight size={18} />
            </button>
          </div>

          <div
            ref={thumbnailRef}
            className="flex gap-3 overflow-x-auto p-2"
            aria-label="Gallery thumbnails"
          >
            {images.map((shot, index) => (
              <button
                key={shot.src}
                type="button"
                aria-label={`Show ${project.title} image ${index + 1}`}
                aria-pressed={featured === index}
                onClick={() => setFeatured(index)}
                className="h-20 w-28 shrink-0 cursor-pointer overflow-hidden rounded-lg border-2 border-slate-300 bg-slate-100 p-1 aria-pressed:border-cyan-500 dark:border-white/20 dark:bg-[#080B12] dark:aria-pressed:border-cyan-400"
              >
                <img
                  src={shot.src}
                  alt={shot.alt ?? shot.caption}
                  loading="lazy"
                  className="h-full w-full object-contain"
                />
              </button>
            ))}
          </div>
        </div>
      )}

      {openIndex !== null && (
        <ImageLightbox
          images={images}
          initialIndex={openIndex}
          title={project.title}
          onClose={() => setOpenIndex(null)}
        />
      )}
    </div>
  );
}