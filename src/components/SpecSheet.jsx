import "../styles/specs.css"
import { moto } from "../data/moto"

export default function SpecSheet() {
  const filas = moto.ficha.filter((f) => f.valor)
  if (filas.length === 0) return null

  return (
    <section className="section">
      <h2>Ficha técnica</h2>
      <dl className="specs">
        {filas.map((f) => (
          <div className="spec-row" key={f.etiqueta}>
            <dt>{f.etiqueta}</dt>
            <dd>{f.valor}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
