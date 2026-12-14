# Cierre — portfolio
Fecha: 2026-12-14
Proyecto: portfolio

## 1. De qué va la siguiente
**La limpieza del corte y la primera lectura de la analítica.**
El perfil de GitHub quedó hecho el 2026-12-14: nombre, bio, web, avatar, README de perfil (`FritzReigar/FritzReigar`), fijados snugtone, fritzreigar.com y Galaxian, y la descripción del repo corregida; el fork `windhawk-mods`, borrado. Las frases de los clientes ya no se piden por mensaje: saldrán de las reseñas de Jami y Tirso en la ficha de Google de Estudio Reigar, cuando exista (`docs/siguiente-portfolio-2026-12.md`). La vuelta atrás del corte venció el 2026-11-16 y `portfolio-v1-6lo.pages.dev` aún responde 200.

## 2. El prompt
```
Portfolio: la limpieza del corte y la primera lectura de la analítica.

Lee el CLAUDE.md (el punto «Vuelta atrás») y plan/README.md. Primero,
la limpieza. Enséñame qué tiene cada rama que sobra y no esté en main:
en remoto analitica, astro, cloudflare/workers-autoconfig y
snugport-primero; en local, además, fichas-ampliadas. Borra solo las que
yo apruebe, una a una. El proyecto portfolio-v1 de Cloudflare lo borro yo
en el panel: dime los pasos y comprueba después que su URL ya no
responde. Luego quita la vuelta atrás del CLAUDE.md y pásala a
historia.md, y mira si el sitemap está en Search Console.

Después, la analítica: lee Web Analytics del sitio de fritzreigar.com
(visitas, páginas, de dónde llegan, idioma, desde el corte) y dime en
diez líneas qué se ve y si algo pide cambiar la web. Sin tocar la web.
Cada push a main, solo con mi OK en esa sesión.

Segunda opinión: antes de tocar código, y otra vez solo si un fallo se
repite, lanza el subagente Plan con model "fable". Dale el encargo, tu
plan (o el fallo) y las rutas que tiene que leer. Dos veces como mucho.
Apunta en «Desvíos» qué cazó, o que nada.
```

## 3. Modelo y esfuerzo
Opus 5.5 en **medio**: es ejecución, aunque borra cosas que no se deshacen (por eso lleva la segunda opinión).

## 4. Cómo abrirla
Sesión nueva en `~/Projects/propios/portfolio`, sin modo plan, en la rama `main`.

## 5. Qué traer
- Acceso al panel de Cloudflare, para borrar `portfolio-v1`.
- Saber si tienes Search Console con `fritzreigar.com`.

## 6. Qué te llevas
- Solo `main` en el repo y la web vieja apagada.
- Un `CLAUDE.md` sin la vuelta atrás.
- La primera lectura de la analítica, en diez líneas.

## 7. Decisiones que tomar
- **Las frases**, desde las reseñas de Google del estudio: cuando lleguen, van bajo la vitrina de cada ficha (en Missphone, en el sitio de «Lo mejor») y en una línea en su tarjeta de la portada, en español y en inglés, tal cual y con su permiso.
- **Las capturas con Navidad** de Missphone. Recomendada: rehacerlas cuando la tienda quite la Navidad, pasado el 6 de enero de 2027 (`plan/capturas.md`).
- **La QA en un teléfono de verdad y en Safari** sigue sin hacerse. Recomendada: cinco minutos en el Nothing, ampliando una captura.
- **LinkedIn** espera al anuncio de Snugport. Ojo: el cierre anterior hablaba de «la publicación con el enlace», y Fritz no quiere posts en LinkedIn; solo se tocan los textos del perfil (`docs/linkedin-cambios-2026-12.md`).
- **La foto de Contacto** sigue sin existir; quien la ponga mira las vistas a 390 y a 1440.
