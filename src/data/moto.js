// Única fuente de verdad del contenido de la landing.
// Para cambiar precio, kilometraje, teléfono, textos o fotos, editar solo este archivo.
// Los campos que queden vacíos ("") no se muestran en la página.

const fotosWeb = require.context("../assets/web", false, /\.jpg$/)
const foto = (n) => fotosWeb(`./foto-${n}.jpg`)
const miniatura = (n) => fotosWeb(`./thumb-${n}.jpg`)

export const moto = {
  modelo: "Yamaha XTZ 250",
  anio: 2009,
  precio: "$5.500.000",
  km: "45.000",
  cilindrada: "249 cc",
  color: "Azul con blanco",
  // "disponible" | "reservada" | "vendida"
  estadoVenta: "disponible",
  estado: "Lista para transferir",
  ubicacion: "La Falda, Córdoba",
  descripcion:
    "Moto versátil ideal para ciudad y montaña. Muy bien cuidada. " +
    "Incluye accesorios que mejoran rendimiento y protección. " +
    "Lista para transferir.",
  caracteristicas: [
    "Cubre puños",
    "Cubrecárter",
    "Vinilo 3M protector",
  ],
  // Se muestran solo las filas con valor.
  ficha: [
    { etiqueta: "Año", valor: "2009" },
    { etiqueta: "Kilometraje", valor: "45.000 km" },
    { etiqueta: "Cilindrada", valor: "249 cc" },
    { etiqueta: "Combustible", valor: "Nafta" },
    { etiqueta: "Color", valor: "Azul con blanco" },
    { etiqueta: "Titular", valor: "Vende el titular" },
    { etiqueta: "Papeles", valor: "Al día" },
  ],
  // Enlace de YouTube en formato embed, ej: "https://www.youtube.com/embed/XXXXXXXXXXX"
  videoUrl: "",
}

export const contacto = {
  whatsapp: "543548542606",
  telefono: "+543548542606",
  mensaje: `Hola, me interesa la ${moto.modelo} ${moto.anio}. ¿Sigue disponible?`,
}

const orden = [
  "0073", "0080", "0067", "0068", "0071", "0069", "0070", "0065", "0082", "0075", "0080b",
]

// La primera foto es la que se muestra al abrir la galería.
export const fotos = orden.map((n, i) => ({
  src: foto(n),
  miniatura: miniatura(n),
  alt: `${moto.modelo} ${moto.anio}, foto ${i + 1}`,
}))

export const fotoPortada = foto("0082")
