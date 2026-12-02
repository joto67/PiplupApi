# 🐧 Piplup API
API estática de Piplups, servida por GitHub Pages.

## Publicarla
1. Crea un repo en GitHub y sube todo a la rama `main`.
2. Settings → Pages → *Deploy from a branch* → `main` / carpeta `/docs`.
3. Settings → Actions → General → Workflow permissions → *Read and write*.
4. Listo: `https://TU_USUARIO.github.io/TU_REPO/`

## Endpoints (`/api/v1/...`)
| Ruta | Qué devuelve |
|---|---|
| `all.json` | Todos los piplups |
| `random.json` | Piplup de la hora (cambia cada hora) |
| `daily.json` | Piplup + dato + saludo del día |
| `piplup/{id}.json` | Uno específico |
| `mood/{mood}.json`, `moods.json` | Por estado de ánimo |
| `tag/{tag}.json`, `tags.json` | Por etiqueta (shiny, gif, pixel…) |
| `facts.json`, `fact-of-the-hour.json` | Datos curiosos |
| `greetings.json`, `greeting-of-the-hour.json` | Saludos en varios idiomas |
| `info.json`, `evolution.json`, `colors.json` | Ficha, evoluciones, paleta |
| `piplup.txt` | Piplup en ASCII |

## Azar real en cada visita
```html
<script src="https://TU_USUARIO.github.io/TU_REPO/piplup.js"></script>
<img id="p"><script>Piplup.img(p, {mood:"happy"})</script>
```
O `<piplup-card mood="cute" tag="shiny" refresh="10">`.

## Agregar tus piplups felices
Sube imágenes a `docs/img/` y agrégalas a `data/piplups.json`:
```json
{"id":10,"name":"Piplup feliz","mood":"happy","tags":["fanart"],"caption":"¡Contento!","image":"https://TU_USUARIO.github.io/TU_REPO/img/feliz.png"}
```
Haz commit y el Action regenera todo. Usa imágenes tuyas o con permiso del autor.
Las imágenes por defecto vienen del repo público PokeAPI/sprites.
Piplup es © Nintendo / Creatures / GAME FREAK; proyecto de fans sin fines de lucro.
