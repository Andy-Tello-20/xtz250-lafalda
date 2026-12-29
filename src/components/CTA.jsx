import { useEffect, useState } from "react"
import "../styles/cta.css"
import { moto } from "../data/moto"
import { WhatsAppButton } from "./ContactButtons"

// Barra fija de contacto: se oculta cuando ya se ve la sección "¿Te interesa?".
export default function CTA() {
  const [oculta, setOculta] = useState(false)

  useEffect(() => {
    const el = document.getElementById("contacto")
    if (!el) return
    const obs = new IntersectionObserver(([e]) => setOculta(e.isIntersecting), { threshold: 0.3 })
    obs.observe(el)
    return () => obs.disconnect()
  }, [])

  if (moto.estadoVenta === "vendida") return null

  return (
    <div className={oculta ? "cta cta-hidden" : "cta"}>
      <WhatsAppButton />
    </div>
  )
}
