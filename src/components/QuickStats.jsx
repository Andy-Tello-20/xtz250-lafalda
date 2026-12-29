import "../styles/stats.css"
import { moto } from "../data/moto"

export default function QuickStats() {
  const datos = [
    { valor: moto.anio, etiqueta: "Año" },
    { valor: moto.km, etiqueta: "Kilómetros" },
    { valor: moto.cilindrada, etiqueta: "Cilindrada" },
  ]

  return (
    <section className="stats" aria-label="Datos principales">
      {datos.map((d) => (
        <div className="stat" key={d.etiqueta}>
          <strong>{d.valor}</strong>
          <span>{d.etiqueta}</span>
        </div>
      ))}
    </section>
  )
}
