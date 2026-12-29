import "../styles/hero.css"
import yamahaLogo from "../assets/yamaha-logo-trim.png"
import { moto, fotoPortada } from "../data/moto"

const ESTADOS = {
  disponible: "Disponible",
  reservada: "Reservada",
  vendida: "Vendida",
}

export default function Hero() {
  const nombre = moto.modelo.replace("Yamaha ", "")

  return (
    <header className="hero">
      <img className="hero-bg" src={fotoPortada} alt={`${moto.modelo} ${moto.anio} ${moto.color.toLowerCase()}`} />
      <div className="hero-shade" />

      <div className="hero-top">
        <img className="yamaha-logo" src={yamahaLogo} alt="Yamaha" />
        <span className={`badge badge-${moto.estadoVenta}`}>{ESTADOS[moto.estadoVenta]}</span>
      </div>

      <div className="hero-content">
        <p className="eyebrow">Yamaha · {moto.anio}</p>
        <h1>{nombre}</h1>
        <p className="price">{moto.precio}</p>
        <ul className="chips">
          <li>{moto.km} km</li>
          <li>{moto.estado}</li>
          {moto.ubicacion && <li>📍 {moto.ubicacion}</li>}
        </ul>
      </div>
    </header>
  )
}
