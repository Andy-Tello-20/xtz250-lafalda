import { moto } from "../data/moto"

export default function Video() {
  if (!moto.videoUrl) return null

  return (
    <section className="section">
      <h2>Video</h2>
      <div className="video-wrap">
        <iframe
          src={moto.videoUrl}
          title={`Video de la ${moto.modelo} ${moto.anio}`}
          loading="lazy"
          allowFullScreen
        />
      </div>
    </section>
  )
}
