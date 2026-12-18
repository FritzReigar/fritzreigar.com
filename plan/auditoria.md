# Auditoría del 2026-12-18 — los arreglos de código

Tanda suelta, fuera de las fases (cerradas el 2026-11-09), como lo fue la analítica. El método es
el de [`README.md`](README.md). La auditoría la hizo el jefe de `~/Projects` desde fuera, el
2026-12-18, y vive en `docs/auditoria-2026-12-18.md`: **está fuera de git y nada de ella entra
aquí** (habla del correo del dominio; decisión 13). Lo que sigue son solo los arreglos del repo.

Lo que la auditoría deja a Fritz en los paneles no es de este plan. La parte del estudio del punto 3
(su `Person` y su pie) la hace la sesión de estudioreigar.com.

## Tanda A — favicon, título y marcado   [x] hecha (2026-12-18, rama `auditoria`)

**Objetivo**: `/favicon.ico` responde en la raíz, el título de la portada cabe en el móvil sin
perder «webs y apps», el `Person` lleva el nombre real como alternativo y las cuatro fichas llevan
su JSON-LD.
**Modelo**: Opus 5.5, esfuerzo medio.
**Leer antes**: la auditoría ENTERA; `CLAUDE.md` (Snugport, Missphone, Artemisa: no se inventa
nada); `plan/contenido.md` § 6.2 y § 6.3.
**Archivos**: `public/favicon.ico` (copia de `public/assets/img/favicon.ico`), `src/data/home.ts`,
`src/components/pages/CasePage.astro`, `e2e/rutas.spec.ts`, `plan/contenido.md`,
`plan/contenido-en.md`, `CLAUDE.md`.
**Reutilizar**: el `jsonLd` que `BaseLayout` ya acepta; el marcado de las fichas del estudio
(`estudio-reigar/web/src/pages/casos/missphone.astro`: `CreativeWork` y `BreadcrumbList`).
**Fuera de alcance**: la parte del estudio del punto 3, los paneles, y cualquier texto visible nuevo.
**Aceptación**:
- `/favicon.ico` da 200 con tipo `image/` (antes, 404).
- Los `title` de las diez indexables, de 60 caracteres como mucho: la portada pasa a «Fritz Reigar ·
  Desarrollador en Valencia: webs y apps» (53) y «Fritz Reigar · Developer in Valencia, Spain: web
  & apps» (55). Cae «freelance», que siguen diciendo la `description`, el `jobTitle` y la página.
- El `Person` (`#fritz`) de las dos portadas: `name` «Fritz Reigar», `jobTitle` «Desarrollador
  freelance» / «Freelance developer» y `alternateName` «Fritz Reif García» (Fritz, 2026-12-18).
- Cada ficha, en los dos idiomas: un `CreativeWork` (`<ficha>#obra`) con el título, la descripción
  de la página, `creator` `#fritz` y la tienda o la app en `about`; y unas migas de tres (portada,
  sección, ficha). La obra es el trabajo, no la tienda: Missphone es heredada.
- Las 26 pruebas nuevas de `e2e/rutas.spec.ts`, vistas en rojo antes del verde.
**Verificación**: `npm run red`.
**Qué trae Fritz**: la decisión del nombre (dada: con `alternateName`).

## Tanda B — las capturas de Missphone sin Navidad   [ ] pendiente, desde el 2027-01-07

> Fecha: **del 7 de enero de 2027 en adelante**, no antes. La tienda lleva Navidad y Reyes como
> una sola temporada y la apaga el 7 de enero (lo hace su propia sesión, en
> `~/Projects/clientes/missphone/`). Capturar antes saca la Navidad otra vez; el límite que puso
> el plan es el 6 de enero, así que la web enseña la Navidad uno o dos días de más, no semanas.

**Objetivo**: la vitrina de Missphone y los «después» de sus parejas, capturados de nuevo sin la
temporada de Navidad, y la web publicada con ellos.
**Modelo**: Opus 5.5, esfuerzo medio.
**Leer antes**: `plan/capturas.md` ENTERO (secciones «Missphone: antes y después» y «Missphone:
vitrina»: anclas, encuadres y el porqué de cada una); `scripts/capturas.py` (su cabecera);
`~/Projects/clientes/missphone/CLAUDE.md` (las pausas entre peticiones a la tienda, y que la
temporada ya está apagada).
**Antes de empezar**: abrir `https://missphone.es/` y comprobar que no queda Navidad: ni en el
menú, ni en la diapositiva 2 del carrusel de la portada, ni en la barra de aviso, ni la fila de
regalos de Navidad bajo la cabecera. Si sigue, se para y se pregunta a la sesión de Missphone.
Ojo: lo que entre en su lugar (San Valentín) también es de temporada; el menú lo enseñará. Se
acepta si no sale en el encuadre más que como una entrada del menú; si asoma un bloque entero,
se elige encuadre o se le pregunta a Fritz.
**Archivos**:
- Origen (en `docs/capturas/missphone/`, fuera de git): `vitrina/missphone-desktop-<fecha>.png` y
  `vitrina/missphone-mobile-<fecha>.png`, y en `despues/` las cuatro que usa la web: 01 (portada a
  1440), 01 (portada a 390), 03 (categorías) y la de la cabecera de fundas.
- `scripts/capturas.py`: las rutas de origen nuevas en `SHOTS`, y la frase de la cabecera sobre la
  vitrina de Navidad.
- `src/assets/shots/missphone/desktop.webp`, `mobile.webp` y `after/*.webp` (los saca el script).
- `src/data/shots.ts`: los `alt` solo si lo que se ve cambia (hoy no nombran la Navidad).
- `plan/capturas.md`: las filas con la fecha nueva y el párrafo «Estacional», cerrado.
- `e2e/vistas.spec.ts-snapshots/`: las vistas que enseñen esas capturas, regeneradas, y el commit
  lo dice.
**Reutilizar**: los «después», con `missphone/herramientas/capturar-portfolio.mjs` y el
`trabajos.json` guardado en `docs/capturas/missphone/` (desde `missphone/`: `node
herramientas/capturar-portfolio.mjs <ruta>/trabajos.json`), que deja el lienzo exacto de cada
«antes». La vitrina, con el `capturar.mjs` del estudio (`estudio-reigar/docs/diseno-rediseno/`),
densidad 2, más la línea que pulsa «Descartar» en el aviso. Luego `python scripts/capturas.py`.
**Fuera de alcance**: `christmas.webp` (la fila «Navidad, San Valentín o el Día de la Madre se
encienden y se apagan»): enseña a propósito una página de temporada y se queda. Los «antes», que
no se pueden repetir. Las demás fichas.
**Aceptación**:
- Ninguna de las seis capturas nuevas enseña Navidad (mirarlas una a una).
- `python scripts/capturas.py` sale con 0: las parejas casan y el total cabe en 3 MB.
- `npm run red` en verde, con las vistas regeneradas solo donde salen estas capturas.
- Previa de la rama vista por Fritz; el merge a `main`, con su OK.
**Verificación**: `python scripts/capturas.py`, `npx playwright test e2e/vistas.spec.ts
--update-snapshots` solo para las vistas afectadas, y `npm run red`.
**Qué trae Fritz**: el OK de que la tienda ya rotó la temporada, y el de publicar.

## Desvíos

- **2026-12-18, tanda A: la obra no apunta a la tienda.** La auditoría hablaba de `CreativeWork`;
  con `url` a missphone.es y `creator` Fritz, el marcado diría que la tienda la hizo él, y el
  `CLAUDE.md` la manda contar como heredada. La obra es la ficha (el trabajo) y lo trabajado va en
  `about`, igual en las cuatro.
