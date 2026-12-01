import { useEffect, useState } from 'react'

const URL_CLIMA =
  'https://api.open-meteo.com/v1/forecast' +
  '?latitude=-39.42&longitude=-71.93' +
  '&current=temperature_2m,wind_speed_10m,weather_code' +
  '&temperature_unit=celsius&wind_speed_unit=kmh' +
  '&timezone=America/Santiago&forecast_days=1'

// Códigos de interpretación WMO de Open-Meteo.
function describirCielo(codigo) {
  if (codigo === 0) return 'Despejado'
  if (codigo === 1) return 'Mayormente despejado'
  if (codigo === 2) return 'Parcialmente nublado'
  if (codigo === 3) return 'Nublado'
  if (codigo === 45 || codigo === 48) return 'Niebla'
  if ([51, 53, 55].includes(codigo)) return 'Llovizna'
  if (codigo === 56 || codigo === 57) return 'Llovizna helada'
  if ([61, 63, 65].includes(codigo)) return 'Lluvia'
  if (codigo === 66 || codigo === 67) return 'Lluvia helada'
  if ([71, 73, 75, 77].includes(codigo)) return 'Nieve'
  if ([80, 81, 82].includes(codigo)) return 'Chubascos'
  if (codigo === 85 || codigo === 86) return 'Chubascos de nieve'
  if (codigo === 95) return 'Tormenta'
  if (codigo === 96 || codigo === 99) return 'Tormenta con granizo'
  return 'Información del cielo no disponible'
}

export default function Clima() {
  const [clima, setClima] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState('')

  useEffect(() => {
    const controlador = new AbortController()

    async function cargarClima() {
      try {
        const respuesta = await fetch(URL_CLIMA, { signal: controlador.signal })
        if (!respuesta.ok) {
          throw new Error(`Open-Meteo respondió ${respuesta.status}`)
        }

        const datos = await respuesta.json()
        const actual = datos?.current
        if (
          !actual ||
          !Number.isFinite(actual.temperature_2m) ||
          !Number.isFinite(actual.wind_speed_10m) ||
          actual.wind_speed_10m < 0 ||
          !Number.isInteger(actual.weather_code)
        ) {
          throw new Error('Open-Meteo devolvió datos incompletos o inválidos')
        }

        if (controlador.signal.aborted) return

        setClima({
          temperatura: actual.temperature_2m,
          viento: actual.wind_speed_10m,
          cielo: describirCielo(actual.weather_code),
        })
      } catch {
        if (!controlador.signal.aborted) {
          setError('No pudimos cargar el clima. Revisa tu conexión y recarga la página.')
        }
      } finally {
        if (!controlador.signal.aborted) {
          setCargando(false)
        }
      }
    }

    cargarClima()
    return () => controlador.abort()
  }, [])

  return (
    <section className="clima" aria-labelledby="titulo-clima">
      <h2 id="titulo-clima">Clima en la ruta</h2>
      <p>Sector del volcán Villarrica.</p>
      {cargando && <p className="estado" role="status">Cargando clima…</p>}
      {error && <p className="estado error" role="alert">{error}</p>}
      {clima && (
        <>
          <p>Temperatura: {clima.temperatura} °C</p>
          <p>Viento: {clima.viento} km/h</p>
          <p>Cielo: {clima.cielo}</p>
          <p className="estado" role="status">Clima actualizado.</p>
        </>
      )}
      <p className="fuente">
        Datos de{' '}
        <a
          href="https://open-meteo.com/"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Fuente del clima: Open-Meteo (se abre en una pestaña nueva)"
        >
          Open-Meteo
        </a>
      </p>
    </section>
  )
}
