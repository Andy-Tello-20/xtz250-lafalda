import { moto } from "../data/moto"

export default function Footer() {
  return (
    <footer className="footer">
      {moto.modelo} {moto.anio}{moto.ubicacion ? ` · ${moto.ubicacion}` : ""}
    </footer>
  )
}
