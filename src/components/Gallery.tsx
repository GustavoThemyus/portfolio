import { useCallback, useEffect, useState } from "react"
import { createPortal } from "react-dom"
import type { GalleryImage } from "../data/projects"
import { useLanguage } from "../i18n/language"

export default function Gallery({ images, layout = "wide" }: { images: GalleryImage[]; layout?: "phone" | "wide" }) {
  const { t } = useLanguage()
  const [open, setOpen] = useState<number | null>(null)

  const close = useCallback(() => setOpen(null), [])
  const step = useCallback(
    (delta: number) => setOpen((i) => (i === null ? i : (i + delta + images.length) % images.length)),
    [images.length],
  )

  useEffect(() => {
    if (open === null) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close()
      if (e.key === "ArrowRight") step(1)
      if (e.key === "ArrowLeft") step(-1)
    }
    window.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      window.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, close, step])

  const phone = layout === "phone"

  return (
    <>
      <ul className={phone ? "grid grid-cols-3 gap-3 md:grid-cols-5" : "grid gap-3 sm:grid-cols-2 md:grid-cols-3"}>
        {images.map((img, i) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => setOpen(i)}
              className={`block w-full overflow-hidden rounded-cards border border-graphite transition-colors hover:border-copper ${
                phone ? "aspect-[9/19]" : "aspect-video"
              }`}
            >
              <img src={img.src} alt={t(img.alt)} loading="lazy" className="h-full w-full object-cover object-top" />
            </button>
          </li>
        ))}
      </ul>

      {open !== null &&
        createPortal(
        <div
          className="fixed inset-0 z-[60] flex items-center justify-center bg-obsidian/95 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={t(images[open].alt)}
          onClick={close}
        >
          <img
            src={images[open].src}
            alt={t(images[open].alt)}
            className="max-h-[85vh] max-w-full rounded-cards border border-graphite object-contain"
            onClick={(e) => e.stopPropagation()}
          />
          <p className="absolute bottom-5 left-1/2 -translate-x-1/2 font-mono text-xs text-fog">
            {open + 1} / {images.length} · {t(images[open].alt)}
          </p>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              step(-1)
            }}
            className="absolute left-3 top-1/2 -translate-y-1/2 rounded-buttons border border-steel px-4 py-3 text-paper-white transition-colors hover:border-paper-white md:left-8"
            aria-label={t("Imagem anterior")}
          >
            ←
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              step(1)
            }}
            className="absolute right-3 top-1/2 -translate-y-1/2 rounded-buttons border border-steel px-4 py-3 text-paper-white transition-colors hover:border-paper-white md:right-8"
            aria-label={t("Próxima imagem")}
          >
            →
          </button>
          <button
            type="button"
            onClick={close}
            className="absolute top-5 right-5 rounded-buttons border border-steel px-4 py-2 text-sm text-paper-white transition-colors hover:border-paper-white"
            aria-label={t("Fechar")}
          >
            {t("Fechar")}
          </button>
        </div>,
          document.body,
        )}
    </>
  )
}
