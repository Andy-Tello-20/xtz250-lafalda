import "../styles/description.css"
import { moto } from "../data/moto"

export default function Description() {
  return (
    <section className="section description">
      <h2>Descripción</h2>
      <p>{moto.descripcion}</p>
    </section>
  )
}
