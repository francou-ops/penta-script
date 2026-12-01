import { EN_PUBLICACION } from '../api.js'

export default function AvisoPublicacion() {
  if (!EN_PUBLICACION) return null
  return (
    <p className="aviso-publicacion" role="note">
      Estás viendo la versión publicada. Las rutas, emprendimientos y reseñas
      funcionan en local y se muestran en el Demo Day. El clima y la hora de
      salida y puesta del sol de Open-Meteo sí están en vivo.
    </p>
  )
}
