# Penta Script — EcoRuta Temuco

Página web informativa sobre rutas y emprendimientos de turismo sustentable en La Araucanía.

## Integrantes y roles (Sprint actual)

| Nombre             | Rol ágil      |
|--------------------|---------------|
| Franco Lillo       | Dev           |
| Cristóbal Dapellus | Scrum Master  |
| Benjamín Pedraza   | Product Owner |
| José Sepúlveda     | QA            |

## Tecnologías utilizadas

- HTML5 (estructura semántica)
- CSS3 (diseño responsivo, mobile first)
- JavaScript (widget de clima con API Open-Meteo)
- React con Vite y React Router (aplicación en la carpeta `app`)
- json-server 0.17.4 (API propia en local)
- Integraciones externas: clima y luz del día con Open-Meteo Forecast API.

## Cómo ejecutar el proyecto

Primero se clona el repositorio:

```bash
git clone https://github.com/francou-ops/penta-script.git
```

**Sitio estático:** no hay que instalar nada. Se abre `index.html` en el navegador o con la extensión Live Server de VS Code.

**Aplicación React:** necesita Node.js y la API propia. Los pasos están en [Cómo levantar la API en local](#cómo-levantar-la-api-en-local).

## Páginas de la aplicación React

| Página | Dirección | Contenido |
|--------|-----------|-----------|
| Inicio | `#/` | Tres rutas destacadas, clima y luz del día |
| Rutas | `#/rutas` | Las nueve rutas con filtro por dificultad |
| Detalle | `#/rutas/:id` | Datos de la ruta y sus reseñas |
| Emprendimientos | `#/emprendimientos` | Emprendimientos con filtro por comuna |

## Páginas del sitio estático

| Página | Archivo | Contenido |
|--------|---------|-----------|
| Inicio | `index.html` | Nueve rutas, ruta destacada, contacto de emergencia y servicios cercanos |
| Rutas fáciles | `pages/vista_1.html` | Tres rutas fáciles y sus recomendaciones |
| Rutas moderadas | `pages/vista_2.html` | Tres rutas moderadas y widget de clima en la ruta destacada |
| Rutas difíciles | `pages/vista_3.html` | Tres rutas difíciles y sus recomendaciones |

## Navegación del prototipo

Las dificultades se enlazan con HTML (`<a href="...">`). La portada muestra nueve rutas y cada vista agrupa tres rutas por dificultad.
La ficha moderada consulta Open-Meteo y muestra temperatura, viento, cielo, estados de carga y error.

## Estado del proyecto

- Sprint actual: Sprint 3
- Interfaz responsive con enfoque mobile first.
- Tres vistas de rutas por dificultad, con nueve rutas en la portada.
- Widget de clima integrado con la API pública Open-Meteo.
- Aplicación React conectada a la API propia: rutas, emprendimientos y reseñas.

## Tablero Trello

Enlace al tablero: https://trello.com/b/XcS33uFd/penta-script

## Enlace de despliegue

- Sitio estático: https://francou-ops.github.io/penta-script/
- Aplicación React: https://francou-ops.github.io/penta-script/aplicacion/

## Estructura actual del repositorio

```
penta-script/
├── index.html          # Página de inicio
├── pages/
│   ├── vista_1.html    # Ruta fácil de ejemplo
│   ├── vista_2.html    # Ruta moderada
│   └── vista_3.html    # Ruta difícil de ejemplo
├── css/
│   └── styles.css      # Hoja de estilos del equipo
├── js/
│   └── main.js          # Consulta y presentación del clima
├── img/                # Imágenes del sitio
├── app/                # Aplicación React
│   ├── db.json         # Datos de la API propia
│   ├── package.json    # Dependencias y scripts
│   ├── public/img/     # Imágenes que usa la aplicación
│   └── src/
│       ├── api.js      # Dirección de la API
│       ├── components/ # Componentes reutilizables
│       └── paginas/    # Vistas de la aplicación
├── .gitignore
└── README.md
```

## Contrato API

Contrato acordado en la reunión frontend-backend del jueves 12 de noviembre de 2026.
La foto de la hoja firmada está en la tarjeta "Contrato API" de Trello.

Si el contrato cambia, se cambia primero aquí y después en el código.

### Recursos

| Recurso | La interfaz lo… | Vistas que lo usan | Para qué le sirve al usuario |
|---|---|---|---|
| `rutas` | solo lee | Inicio, ListaRutas, DetalleRuta | Comparar rutas por distancia, dificultad y accesibilidad para elegir según el nivel. |
| `emprendimientos` | solo lee | Emprendimientos, ListaEmprendimientos | Encontrar servicios cercanos a una ruta antes de iniciar el recorrido. |
| `resenas` | lee, crea y borra | DetalleRuta, FormularioResena | Leer opiniones de otros visitantes y dejar una reseña después del recorrido. Cualquier visitante puede borrar reseñas desde DetalleRuta. |

### Modelo de datos

El `id` siempre es `number` y lo genera el servidor. El frontend no lo envía al crear un recurso.

**`resenas`**

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | `number` | Lo genera el servidor. |
| `rutaId` | `number` | Obligatorio; debe ser el `id` de una ruta existente. |
| `autor` | `string` | Obligatorio; máximo 20 caracteres. |
| `nota` | `number` | Obligatoria; número entero entre 1 y 5. |
| `comentario` | `string` | Opcional; máximo 300 caracteres. |

```ts
interface Resena {
  id: number;
  rutaId: number;
  autor: string;
  nota: number;
  comentario?: string;
}
```

```json
{
  "id": 1,
  "rutaId": 1,
  "autor": "Miguel Debian",
  "nota": 5,
  "comentario": "Buen sendero"
}
```

**`rutas`**

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | `number` | Lo genera el servidor. |
| `nombre` | `string` | Obligatorio; máximo 60 caracteres. |
| `imagen` | `string` | Obligatorio; ruta relativa sin `/` inicial. |
| `alt` | `string` | Obligatorio. |
| `distanciaKm` | `number` | Obligatorio; en kilómetros y mayor que 0. |
| `dificultad` | `string` | Obligatoria; solo `facil`, `moderada` o `dificil`. |
| `descripcion` | `string` | Opcional; máximo 200 caracteres. |
| `accesible` | `boolean` | Obligatorio; `true` o `false`. |

```ts
interface Ruta {
  id: number;
  nombre: string;
  imagen: string;
  alt: string;
  distanciaKm: number;
  dificultad: string;
  descripcion?: string;
  accesible: boolean;
}
```

```json
{
  "id": 1,
  "nombre": "Sendero volcán Villarrica",
  "imagen": "img/volcan-villarrica.jpg",
  "alt": "Vista del sendero del volcán Villarrica",
  "distanciaKm": 12,
  "dificultad": "moderada",
  "descripcion": "Sendero de ascenso al volcán Villarrica",
  "accesible": false
}
```

**`emprendimientos`**

| Campo | Tipo | Reglas |
|---|---|---|
| `id` | `number` | Lo genera el servidor. |
| `nombre` | `string` | Obligatorio; máximo 60 caracteres. |
| `rubro` | `string` | Obligatorio; máximo 40 caracteres. |
| `comuna` | `string` | Obligatoria. |
| `enlace` | `string` | Obligatorio; ruta relativa sin `/` inicial. |

```ts
interface Emprendimiento {
  id: number;
  nombre: string;
  rubro: string;
  comuna: string;
  enlace: string;
}
```

```json
{
  "id": 1,
  "nombre": "Artesanías de Pucón",
  "rubro": "Artesanía local",
  "comuna": "Pucón",
  "enlace": "pages/vista_2.html"
}
```

### Contrato

| Método | Endpoint | Envía el frontend | Responde la API | Código | Vista o componente |
|---|---|---|---|---|---|
| `GET` | `/rutas` | nada | arreglo de rutas | 200 | Inicio, ListaRutas |
| `GET` | `/rutas/:id` | nada | una ruta | 200 · 404 | DetalleRuta |
| `GET` | `/emprendimientos` | nada | arreglo de emprendimientos | 200 | Emprendimientos, ListaEmprendimientos |
| `GET` | `/resenas?rutaId=:id` | nada | arreglo de resenas de una ruta | 200 | DetalleRuta |
| `POST` | `/resenas` | `{ rutaId, autor, nota, comentario }`; los tres primeros campos son obligatorios y `comentario` es opcional | resena creada con su `id` | 201 | FormularioResena |
| `DELETE` | `/resenas/:id` | nada; el `id` va en la URL | `{}` si se elimina o error si no existe | 200 · 404 | DetalleRuta; cualquier visitante puede borrar una reseña |

### Cómo levantar la API en local

La API usa json-server 0.17.4 y sus datos están en `app/db.json`.

La primera vez, dentro de `app`:

```bash
npm install
```

Después se abren dos terminales, las dos dentro de `app`:

| Terminal | Comando | Dirección |
|---|---|---|
| API | `npm run api` | http://localhost:3001 |
| Aplicación | `npm run dev` | http://localhost:5173 |

Para comprobar la API, abrir http://localhost:3001/rutas.

json-server modifica `db.json` al crear o borrar datos. Si solo estaban probando, antes del commit ejecutar desde la raíz:

```bash
git restore app/db.json
```

GitHub Pages no ejecuta json-server, así que la API solo funciona en local.

### APIs públicas externas

Inicio de React muestra el clima y la luz del día del sector del volcán Villarrica.
Cada componente hace su propia consulta con `fetch` dentro de `useEffect` y tiene
estados independientes de carga y error. Si falla una consulta, las demás partes
de la vista siguen disponibles. Ambas integraciones funcionan en local y en la
versión publicada, sin claves de API y con un enlace visible a la fuente.

**Clima**

| Dato | Valor |
|---|---|
| Nombre | Open-Meteo Forecast API (clima actual) |
| URL base | `https://api.open-meteo.com/v1/` |
| Endpoint | `/forecast?latitude=-39.42&longitude=-71.93&current=temperature_2m,wind_speed_10m,weather_code&temperature_unit=celsius&wind_speed_unit=kmh&timezone=America/Santiago&forecast_days=1` |
| Requiere autenticación | No |
| Vista y componente | Inicio, `Clima.jsx` |
| Datos mostrados | Temperatura en °C, viento en km/h y descripción del cielo según el código WMO. |
| Para qué le sirve al usuario | Consultar las condiciones del sector antes de preparar su recorrido. |

**Luz del día**

| Dato | Valor |
|---|---|
| Nombre | Open-Meteo Forecast API (Luz del día) |
| URL base | `https://api.open-meteo.com/v1/` |
| Endpoint que usaremos | `/forecast?latitude=-39.42&longitude=-71.93&daily=sunrise,sunset&timezone=America/Santiago&forecast_days=1` |
| Requiere autenticación | No |
| Vista en que aparece | Inicio |
| Para qué le sirve al usuario | Consultar la hora de salida y puesta del sol para planificar el regreso antes de que anochezca. |
