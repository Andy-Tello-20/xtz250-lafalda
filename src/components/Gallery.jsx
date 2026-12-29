import { useCallback, useEffect, useRef, useState } from "react"
import "../styles/gallery.css"
import { fotos } from "../data/moto"

const total = fotos.length

export default function Gallery() {
  const [selected, setSelected] = useState(0)
  const [open, setOpen] = useState(false)
  const touchX = useRef(null)
  const activeThumb = useRef(null)
  const strip = useRef(null)

  const prev = useCallback(() => setSelected((i) => (i - 1 + total) % total), [])
  const next = useCallback(() => setSelected((i) => (i + 1) % total), [])

  // Teclado: flechas para cambiar y Esc para cerrar la pantalla completa.
  useEffect(() => {
    if (!open) return
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false)
      if (e.key === "ArrowLeft") prev()
      if (e.key === "ArrowRight") next()
    }
    document.addEventListener("keydown", onKey)
    document.body.style.overflow = "hidden"
    return () => {
      document.removeEventListener("keydown", onKey)
      document.body.style.overflow = ""
    }
  }, [open, prev, next])

  // Mantiene visible la miniatura activa, desplazando solo la tira (no la página).
  useEffect(() => {
    const el = activeThumb.current, box = strip.current
    if (!el || !box) return
    box.scrollTo({ left: el.offsetLeft - (box.clientWidth - el.clientWidth) / 2, behavior: "smooth" })
  }, [selected])

  const onTouchStart = (e) => { touchX.current = e.touches[0].clientX }
  const onTouchEnd = (e) => {
    if (touchX.current === null) return
    const dx = e.changedTouches[0].clientX - touchX.current
    touchX.current = null
    if (Math.abs(dx) > 50) (dx < 0 ? next() : prev())
  }

  const foto = fotos[selected]

  return (
    <section className="section">
      <h2>Galería</h2>

      <div className="gallery-main" onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
        <button type="button" className="gallery-open" onClick={() => setOpen(true)} aria-label="Ver foto en pantalla completa">
          <img src={foto.src} alt={foto.alt} />
        </button>
        <button type="button" className="nav-btn nav-prev" onClick={prev} aria-label="Foto anterior">‹</button>
        <button type="button" className="nav-btn nav-next" onClick={next} aria-label="Foto siguiente">›</button>
        <span className="counter" aria-live="polite">{selected + 1} / {total}</span>
      </div>

      <div className="thumbnails" ref={strip}>
        {fotos.map((f, i) => (
          <button
            key={f.src}
            ref={i === selected ? activeThumb : null}
            type="button"
            className={i === selected ? "thumb active" : "thumb"}
            onClick={() => setSelected(i)}
            aria-label={`Ver foto ${i + 1} de ${total}`}
            aria-pressed={i === selected}
          >
            <img src={f.miniatura} alt="" loading="lazy" />
          </button>
        ))}
      </div>

      {open && (
        <div className="lightbox" role="dialog" aria-modal="true" aria-label="Galería en pantalla completa"
          onClick={() => setOpen(false)} onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}>
          <button type="button" className="lb-close" onClick={() => setOpen(false)} aria-label="Cerrar">×</button>
          <button type="button" className="nav-btn nav-prev" onClick={(e) => { e.stopPropagation(); prev() }} aria-label="Foto anterior">‹</button>
          <img src={foto.src} alt={foto.alt} onClick={(e) => e.stopPropagation()} />
          <button type="button" className="nav-btn nav-next" onClick={(e) => { e.stopPropagation(); next() }} aria-label="Foto siguiente">›</button>
          <span className="counter">{selected + 1} / {total}</span>
        </div>
      )}
    </section>
  )
}
