import "../styles/contact.css"
import { moto } from "../data/moto"
import { WhatsAppButton, CallButton } from "./ContactButtons"

export default function Contact() {
  if (moto.estadoVenta === "vendida") {
    return (
      <section className="section contact" id="contacto">
        <h2>Esta moto ya fue vendida</h2>
        <p>Gracias por pasar.</p>
      </section>
    )
  }

  return (
    <section className="section contact" id="contacto">
      <h2>¿Te interesa?</h2>
      <p>
        Escribime y coordinamos para que la veas
        {moto.ubicacion ? ` en ${moto.ubicacion}` : ""}.
      </p>
      <div className="contact-actions">
        <WhatsAppButton />
        <CallButton>Llamar</CallButton>
      </div>
    </section>
  )
}
