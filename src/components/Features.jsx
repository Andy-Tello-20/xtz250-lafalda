import "../styles/features.css"
import { moto } from "../data/moto"

export default function Features() {
  const items = [`${moto.km} km reales`, ...moto.caracteristicas]

  return (
    <section className="section">
      <h2>Incluye</h2>
      <ul className="features">
        {items.map((texto) => (
          <li className="feature" key={texto}>{texto}</li>
        ))}
      </ul>
    </section>
  )
}
