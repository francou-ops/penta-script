# Penta Script — EcoRuta Temuco

Página web informativa sobre rutas y emprendimientos de turismo sustentable en La Araucanía.

## Integrantes y roles (Sprint 3)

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

### Requisitos

- Git para clonar el repositorio.
- Node.js 24.x y npm. También son compatibles Node.js 20.x desde 20.19 y Node.js 22.x desde 22.13, considerando tanto Vite como ESLint. El entorno de las pruebas usa Node.js 24.19.0 y npm 11.17.0.
- Un navegador con conexión a Internet para consultar Open-Meteo. La API propia se ejecuta en el computador.

Comprobar las versiones instaladas:

```bash
node --version
npm --version
```

### Clonar el repositorio

```bash
git clone https://github.com/francou-ops/penta-script.git
cd penta-script
```

Los pasos siguientes parten de la carpeta `penta-script` recién clonada.

### Sitio estático

Abrir [index.html](index.html) en el navegador o con Live Server de VS Code. No requiere instalar las dependencias de React ni iniciar json-server. El clima necesita conexión a Internet.

### Cómo levantar la API en local

Instalar las dependencias de React y json-server desde la raíz del repositorio:

```bash
cd app
npm install
```

**Terminal 1 — API propia.** Mantener esta terminal en `penta-script/app` y ejecutar:

```bash
npm run api
```

La API usa json-server 0.17.4, escucha en el puerto **3001** y guarda los datos en [app/db.json](app/db.json). Comprobar que [http://localhost:3001/rutas](http://localhost:3001/rutas) devuelve las rutas antes de continuar. Esta terminal debe permanecer ejecutándose.

**Terminal 2 — React.** Abrir otra terminal en la raíz `penta-script` y ejecutar:

```bash
cd app
npm run dev
```

Abrir [http://localhost:5173/](http://localhost:5173/). Si Vite indica otro puerto porque el 5173 está ocupado, usar la dirección que muestra la terminal. La API debe seguir en el puerto 3001, que es el configurado en `app/src/api.js`.

Para detener cualquiera de los servidores, pulsar `Ctrl+C` en su terminal. Si Vite muestra `spawn EPERM` en Windows, usar la [alternativa del cargador nativo](#error-de-permisos-de-vite-en-windows).

### Compilar y previsualizar la publicación

En una terminal ubicada en `penta-script/app`:

```bash
npm run lint
npm run build
npm run preview
```

- `lint` comprueba el código con ESLint.
- `build` genera la aplicación en **`aplicacion/`**, en la raíz del repositorio; reemplaza el contenido anterior de esa carpeta.
- `preview` sirve esa compilación, normalmente en [http://localhost:4173/](http://localhost:4173/). Usar la URL que indique la terminal.

La previsualización usa el mismo modo de producción que GitHub Pages: muestra el aviso de versión publicada, consulta clima y luz del día, y no utiliza la API propia local. Para probar rutas, emprendimientos y reseñas con json-server, usar **`npm run dev`**.

Cuando un cambio de React deba publicarse, regenerar `aplicacion/` e incluirla junto con el código fuente en el PR. Después de la revisión y fusión en `main`, comprobar que terminó el despliegue de Pages y recorrer la URL publicada. El sitio estático de la raíz conserva sus archivos y su carpeta `img/`.

### Error de permisos de Vite en Windows

En el entorno Windows de las pruebas apareció `spawn EPERM` al cargar `vite.config.js` con el cargador predeterminado. Si ocurre, ejecutar la alternativa correspondiente desde `penta-script/app`:

| Tarea | Comando alternativo |
|---|---|
| Iniciar React | `npm run dev -- --configLoader native` |
| Compilar | `npm run build -- --configLoader native` |
| Previsualizar | `npm run preview -- --configLoader native` |

Son opciones de ejecución de Vite; no requieren cambiar el código ni la configuración del proyecto. La API se sigue iniciando con `npm run api`.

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
Las tarjetas del sitio estático y las fichas moderadas consultan Open-Meteo y muestran temperatura, viento, cielo y estados de carga y error.

## Estado del proyecto

- Sprint actual: Sprint 3
- Interfaz responsive con enfoque mobile first.
- Tres vistas de rutas por dificultad, con nueve rutas en la portada.
- Clima en el sitio estático y dos consultas independientes de clima y luz del día en Inicio de React.
- Aplicación React conectada a la API propia: rutas, emprendimientos y reseñas.

## Tablero Trello

Enlace al tablero: [Penta Script en Trello](https://trello.com/b/XcS33uFd/penta-script).

## Enlace de despliegue

- [Sitio estático en GitHub Pages](https://francou-ops.github.io/penta-script/).
- [Aplicación React en GitHub Pages](https://francou-ops.github.io/penta-script/aplicacion/).
- [Repositorio](https://github.com/francou-ops/penta-script), [Pull Requests](https://github.com/francou-ops/penta-script/pulls) y [ejecuciones del despliegue](https://github.com/francou-ops/penta-script/actions).

La versión publicada muestra un aviso que distingue las funciones locales de las externas. GitHub Pages sirve archivos estáticos y no ejecuta json-server: allí se pueden recorrer las vistas, pero las rutas, emprendimientos y reseñas muestran sus mensajes de API no disponible. **Clima y Luz del día sí consultan Open-Meteo en vivo.**

## Decisiones técnicas

| Decisión | Motivo y comportamiento |
|---|---|
| React Router con `HashRouter` | Las rutas quedan después de `#`, por ejemplo `aplicacion/#/rutas/1`. Al recargar, Pages recibe la petición al mismo `index.html`, por lo que no necesita reescrituras del servidor. |
| Componentes, props y estado | Las páginas consultan los datos y pasan props a listas y tarjetas. `useState` conserva datos, filtros y mensajes; los callbacks actualizan las reseñas después de crear o borrar. |
| Consultas dentro de `useEffect` | Las peticiones se ejecutan al montar la vista o al cambiar el id del detalle. Cada integración externa maneja su carga y error por separado, para mantener disponible el resto de Inicio. |
| json-server como API propia | Permite demostrar lecturas y creación/borrado de reseñas con persistencia en `app/db.json`. El formulario valida autor, nota y comentario antes del POST. |
| Configuración local y publicada | `app/src/api.js` usa `http://localhost:3001` en desarrollo. En producción usa `https://api-propia.invalid` para mostrar el estado de API no disponible, acompañado del aviso de publicación. |
| Compilación para la subcarpeta de Pages | Vite usa `base: './'` y `outDir: '../aplicacion'`. Las referencias relativas permiten servir la compilación dentro de `/penta-script/aplicacion/`. |
| Imágenes de cada versión | El sitio estático usa `img/`. React usa `app/public/img/`, que Vite copia a `aplicacion/img/` al compilar. Ambas versiones necesitan conservar sus imágenes. |
| Navegación accesible | Se mantiene un `h1` por vista, enlace de salto, texto alternativo en imágenes y foco visible. Al cambiar de vista se actualizan el título de la pestaña, el foco del encabezado principal y la posición de desplazamiento. |

## Estructura actual del repositorio

```
penta-script/
├── index.html          # Página de inicio
├── pages/
│   ├── vista_1.html    # Tres fichas de rutas fáciles
│   ├── vista_2.html    # Tres fichas de rutas moderadas
│   └── vista_3.html    # Tres fichas de rutas difíciles
├── css/
│   └── styles.css      # Hoja de estilos del equipo
├── js/
│   └── main.js          # Consulta y presentación del clima
├── img/                # Imágenes del sitio
├── favicon.svg         # Icono del sitio estático
├── aplicacion/         # Compilación de React que sirve GitHub Pages
├── app/                # Aplicación React
│   ├── db.json         # Datos de la API propia
│   ├── package.json    # Dependencias y scripts
│   ├── vite.config.js  # Base relativa y salida hacia aplicacion/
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
| `ubicacion` | `string` | Dato complementario para el detalle; opcional. |
| `tiempoIdaVuelta` | `string` | Tiempo estimado total de ida y vuelta; opcional. |
| `puntoPartida` | `string` | Lugar de inicio del recorrido; opcional. |
| `alturaMaxima` | `string` | Altura máxima con su unidad; opcional. |
| `tipoTerreno` | `string` | Descripción del terreno; opcional. |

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
  ubicacion?: string;
  tiempoIdaVuelta?: string;
  puntoPartida?: string;
  alturaMaxima?: string;
  tipoTerreno?: string;
}
```

El detalle muestra «Información no disponible» si falta alguno de esos datos complementarios.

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

## APIs públicas externas

Inicio de React muestra el clima y la luz del día del sector del volcán Villarrica.
Cada componente hace su propia consulta con `fetch` dentro de `useEffect` y tiene
estados independientes de carga y error. Si falla una consulta, las demás partes
de la vista siguen disponibles. Ambas integraciones funcionan en local y en la
versión publicada, sin claves de API y con un enlace visible a la fuente.

**Clima**

| Dato | Valor |
|---|---|
| Nombre | Open-Meteo Forecast API (clima actual) |
| Fuente | [Open-Meteo](https://open-meteo.com/) y su [documentación](https://open-meteo.com/en/docs). |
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
| Fuente | [Open-Meteo](https://open-meteo.com/) y su [documentación](https://open-meteo.com/en/docs). |
| URL base | `https://api.open-meteo.com/v1/` |
| Endpoint | `/forecast?latitude=-39.42&longitude=-71.93&daily=sunrise,sunset&timezone=America/Santiago&forecast_days=1` |
| Requiere autenticación | No |
| Vista y componente | Inicio, `LuzDelDia.jsx` |
| Datos mostrados | Hora de salida y puesta del sol en la zona `America/Santiago`. |
| Para qué le sirve al usuario | Consultar la hora de salida y puesta del sol para planificar el regreso antes de que anochezca. |

## Recorrido de comprobación

Con la API y React en desarrollo, realizar estas pruebas y registrar los resultados en el QA. La tabla describe qué comprobar; no acredita que el QA cruzado esté cerrado.

| Prueba | Pasos y resultado esperado |
|---|---|
| Inicio y datos locales | Abrir Inicio con `npm run api` y `npm run dev` activos. Se muestran tres rutas destacadas y las tarjetas de clima y Luz del día. |
| Búsqueda y filtros | Buscar «Los Lagos» desde Inicio; el listado muestra la coincidencia. Limpiar filtros permite ver las nueve rutas. Seleccionar una dificultad reduce el listado y conserva enlaces al detalle por id. |
| Detalle e id inexistente | Abrir una ruta desde su tarjeta. Probar después `#/rutas/999999`: debe aparecer «Ruta no encontrada», con navegación para volver. |
| Crear y borrar con persistencia | En el detalle, enviar una reseña de prueba con autor, nota y comentario opcional. Recargar y comprobar que sigue publicada. Borrar únicamente esa reseña, volver a recargar y comprobar que desapareció. |
| Validaciones | Intentar enviar sin autor: debe aparecer un mensaje. El formulario limita el autor a 20 caracteres, el comentario a 300 y permite notas enteras de 1 a 5. |
| API detenida | Detener json-server con `Ctrl+C` en la terminal 1. Visitar o recargar Inicio, Rutas, Detalle y Emprendimientos: cada vista muestra su mensaje de error y mantiene el menú. Las consultas externas siguen siendo independientes. Reiniciar `npm run api` y recargar para continuar. |
| Publicación | Abrir la aplicación desde el enlace del sitio estático. Comprobar el aviso, cada opción del menú y la recarga de una vista interna sin 404. Clima y Luz del día deben mostrar datos o su propio mensaje de error; la API propia no está publicada. |
| Teclado y móvil | Recorrer enlaces, filtros y formulario con `Tab`, `Shift+Tab` y `Enter`. Comprobar el enlace de salto y el foco visible. A 375 px de ancho, todo debe poder leerse sin zoom ni desplazamiento horizontal. |

Para medir accesibilidad, ejecutar **Lighthouse, categoría Accesibilidad**, en Inicio y en otra vista, por ejemplo un detalle válido, con la API local activa. La meta de la rúbrica es **90 o más en ambas**. Guardar los informes o capturas indicando URL, versión del código y fecha; repetir la medición tras cambios de interfaz.

Las reseñas de prueba modifican `app/db.json`. Eliminarlas desde la interfaz al terminar. Si se necesita recuperar toda la base, revisar primero `git diff -- app/db.json` desde la raíz; `git restore app/db.json` descarta todos los cambios locales de ese archivo y solo debe usarse cuando sean datos de prueba prescindibles.

## QA cruzado y cierre del Demo Day

Los hallazgos se registran en [Issues](https://github.com/francou-ops/penta-script/issues), usando la [plantilla de hallazgo QA](.github/ISSUE_TEMPLATE/hallazgo-qa.md). Cada registro debe permitir repetir la prueba: equipo revisor, URL, entorno, pasos, resultado esperado y obtenido, impacto y evidencia.

El cierre se acredita con el PR de corrección enlazado y el resultado de la nueva prueba. Los issues bloqueantes e importantes recibidos deben estar cerrados, o incluir un comentario que explique por qué permanecen abiertos. Si el equipo revisor no encuentra problemas, registrar quién revisó, cuándo, qué recorrió y el resultado real, sin crear hallazgos ficticios.

Para la demo técnica, preparar el recorrido de cinco pasos: Inicio con datos de ambas integraciones externas; buscar o filtrar y entrar al detalle; crear una reseña y comprobar su persistencia; mostrar el mensaje al detener la API; y abrir la versión publicada. Mantener capturas de la parte local como respaldo. Pitch y demo comparten un máximo de diez minutos y deben participar todos los integrantes.

El producto técnico se evalúa sobre lo fusionado en `main` hasta el **miércoles 9 de diciembre de 2026 a las 23:59**. Antes del cierre, seguir este README desde una copia del repositorio, comprobar la correspondencia entre código y `aplicacion/`, revisar el despliegue y registrar las evidencias del QA.
