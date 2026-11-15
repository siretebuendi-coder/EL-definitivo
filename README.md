# 💰 El Millón: juego de trampillas

Juego para jugar en grupo, inspirado en *Atrapa un millón*. La **tele** muestra un **QR**. Cada pareja lo escanea con su móvil y arrastra con el dedo sus fajos de **25.000 €**.

## Archivos (todos sueltos, sin carpetas)

| Archivo | Qué es | ¿Lo tienes que tocar? |
|---|---|---|
| `config.js` | Claves de Supabase y tiempos | ✅ **SÍ, solo este** |
| `index.html` | Página principal | No |
| `styles.css` | Diseño | No |
| `questions.js` | Preguntas | Solo si quieres cambiarlas |
| `app.js` | Lógica del juego | No |
| `README.md` | Estas instrucciones | No |

---

## 1. Poner las claves de Supabase

1. En <https://supabase.com>, entra en tu proyecto:
   - **Project URL**: en el botón **Connect** de arriba, o en ⚙️ **Project Settings → Data API**.
   - **Clave**: en ⚙️ **Project Settings → API Keys**. Copia la **publishable** (`sb_publishable_...`) o, en *Legacy API keys*, la **anon public** (`eyJ...`).
   - ⚠️ No uses la *secret* ni la *service_role*.
2. Abre **`config.js`** con el Bloc de notas (clic derecho → *Abrir con* → *Bloc de notas*). Es un archivo cortito.
3. Cambia lo que va **entre comillas**:
   ```js
   window.SUPABASE_URL = "https://abcdxyz.supabase.co";
   window.SUPABASE_ANON_KEY = "sb_publishable_xxxx";
   ```
4. Guarda con **Ctrl + S**.

## 2. Subirlo a GitHub

1. <https://github.com> → **New repository** → ponle un nombre (por ejemplo `millon`) → **Create repository**.
2. Pulsa **uploading an existing file**.
3. Selecciona **los 6 archivos** a la vez (Ctrl + A) y arrástralos. Después pulsa **Commit changes**.
4. En la portada del repositorio tienen que verse los 6 archivos sueltos: `app.js`, `config.js`, `index.html`, `questions.js`, `README.md` y `styles.css`.

## 3. Publicarlo en Vercel

1. <https://vercel.com> → entra con tu cuenta de GitHub.
2. **Add New → Project** → elige el repositorio → **Import**.
   - Si no aparece, pulsa **Adjust GitHub App Permissions** y dale acceso al repositorio.
3. *Framework Preset*: **Other**. *Root Directory*: déjalo **vacío**. Pulsa **Deploy**.
4. Abre la dirección que te da Vercel (`https://....vercel.app`). Tiene que salir la portada azul oscuro con «EL MILLÓN» en dorado.

Si más adelante cambias algo en GitHub, Vercel lo vuelve a publicar solo.

---

## Cómo se juega

1. En la tele, abre la web → **📺 Pantalla principal**. Sale un **QR** y un código.
2. Cada pareja **escanea el QR** con el móvil, escribe su nombre y pulsa **Entrar** (máximo 3 parejas).
3. En la tele, pulsa **Empezar partida**.
4. Cuando le toca, la pareja elige tema y **arrastra los fajos** a las respuestas. Los botones *1 / 2 / 4 / 10 / Todos* sirven para mover varios fajos de golpe. Después pulsa **Confirmar**.
5. Se abren las trampillas incorrectas, el dinero cae, y pasa el turno a la siguiente pareja.

**Reglas:** cada pareja empieza con 1.000.000 € (40 fajos de 25.000 €). Hay 8 preguntas: las 4 primeras con 4 respuestas, de la 5 a la 7 con 3, y la 8ª con 2 (todo o nada). Hay 60 segundos por pregunta, y siempre hay que dejar al menos una trampilla vacía. El dinero que no se coloca, se pierde.

¿Sin móviles? En la portada está **«jugad todos en un solo dispositivo»**.

## Si algo falla

- **Página en blanco:** los archivos no están sueltos en la portada de GitHub, o *Root Directory* no está vacío en Vercel (Settings → Build and Deployment).
- **«⚠️ Falta configurar Supabase»:** `config.js` todavía tiene el texto de ejemplo. Edítalo en GitHub (ábrelo → lápiz ✏️ → pega tus claves → **Commit changes**).
- **El móvil se queda en «Buscando la pantalla principal…»:** revisa la URL y la clave. En Supabase, **Realtime → Settings**, desactiva *Private channels only* si está activado.

## Cambiar preguntas

Están en `questions.js`. Cada línea es así:
`Q("Tema","¿Pregunta?",["Respuesta CORRECTA","Incorrecta 1","Incorrecta 2","Incorrecta 3"]);`
La primera respuesta siempre es la buena (el juego las baraja). Pon 4 respuestas para las preguntas 1-4, 3 para las 5-7 y 2 para la final.
