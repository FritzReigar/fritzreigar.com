# Cierre — portfolio
Fecha: 2026-12-09
Proyecto: portfolio

## 1. De qué va la siguiente
**Las tres cosas que faltan: la frase de Limpiezas Artemisa, la de Missphone y el perfil de GitHub.**
El portfolio renovado ya está publicado y comprobado (`18cc836` y `c96a425`, con la CI en verde). GitHub se puede hacer aunque las frases no hayan llegado.

## 2. El prompt
```
Portfolio: las frases de los clientes y mi perfil de GitHub.

Lee el CLAUDE.md, plan/README.md y docs/siguiente-portfolio-2026-12.md
entero. Pregúntame primero si ya han contestado los clientes. Con cada
frase que haya llegado: en la ficha, en grande, justo debajo de la vitrina
(en Missphone, en el sitio de «Lo mejor»), y en la portada, una línea con
el nombre en su tarjeta, en español y en inglés. Si falta alguna, no te
inventes nada y sigue.

Después, GitHub: propónme los textos del perfil (nombre, bio, web, foto,
README de perfil), qué repos fijar y las descripciones que hay que
corregir. Los cambios de la cuenta, con mi OK. Enséñame la web antes de
publicar: cada push a main, solo con mi OK en esa sesión.
```

## 3. Modelo y esfuerzo
Opus 5.5 en **medio**: es ejecución, con el sitio de cada frase ya propuesto.

## 4. Cómo abrirla
Sesión nueva en `~/Projects/propios/portfolio`, sin modo plan, en la rama `main`.

## 5. Qué traer
- Las frases de los dos clientes, si han contestado. Los mensajes para pedirlas están en `docs/siguiente-portfolio-2026-12.md`.
- Chrome abierto, con la sesión de GitHub iniciada.

## 6. Qué te llevas
- Las dos fichas de Trabajo y la portada, con lo que dicen los clientes.
- Un perfil de GitHub con nombre, bio, web y foto, con Snugtone y el portfolio delante.

## 7. Decisiones que tomar
- **Dónde van las frases.** Recomendada: en la ficha, en grande, y en la portada, en una línea.
- **LinkedIn** espera al anuncio de Snugport: Fritz avisa, y entonces van la publicación con el enlace y los textos del perfil (`docs/linkedin-cambios-2026-12.md`).
- **La limpieza del corte** sigue pendiente: borrar `portfolio-v1` (aún responde) y las ramas que sobran (`astro`, `analitica`, `cloudflare/workers-autoconfig`, `snugport-primero` y `fichas-ampliadas`, esta solo en local), y quitar del `CLAUDE.md` la vuelta atrás. Recomendada: en una sesión corta aparte.
- **Las capturas con Navidad** de Missphone. Recomendada: rehacerlas cuando la tienda quite la Navidad, pasado el 6 de enero de 2027 (`plan/capturas.md`).
- **La QA en un teléfono de verdad y en Safari** sigue sin hacerse. Recomendada: cinco minutos en el Nothing, y ahora además ampliando una captura.
- **La primera lectura de la analítica.** Recomendada: pedirla en cualquier sesión del portfolio.
