# ¿Cuál es? El dinero de mi Ecuador

Herramienta del **Centro Creser** (Cuenca) para que niños con autismo aprendan a **distinguir** los billetes y monedas de Ecuador. Usa fotos reales de las piezas e incluye seis niveles. Trae registro por niño, gráficas de progreso y fichas para imprimir y trabajar con material físico.

Esta carpeta es la **versión instalable**: se publica en GitHub Pages, se instala en la tableta o el celular como una app y después funciona **sin internet**.

## Qué hay en esta carpeta

| Archivo | Para qué sirve |
|---|---|
| `index.html` | La app completa, con fotos, letra Print Clearly y voces incluidas. |
| `manifest.webmanifest` | Nombre, icono y forma de abrirse al instalarla (pantalla completa, horizontal). |
| `sw.js` | Guarda la app en el dispositivo para que funcione sin internet y avisa cuando hay versión nueva. |
| `iconos/` | Iconos de la app. Son **provisionales** y se reemplazarán por el icono definitivo. |
| `.nojekyll` | Archivo vacío que le indica a GitHub que publique los archivos tal cual. No lo borre. |
| `LICENCIA-FUENTE.txt` | Licencia de la letra Print Clearly. |

## Publicar por primera vez (una sola vez, unos 10 minutos)

1. Entre a <https://github.com> con la **cuenta del centro**. Si no hay, cree una con el correo institucional. Use una cuenta del centro y no una personal, para que la app no dependa de una persona que se vaya.
2. Pulse **New repository** (botón verde o el «+» arriba a la derecha).
   - Nombre: `cual-es`
   - Marque **Public**. GitHub Pages gratuito solo publica repositorios públicos. En el repositorio no hay ningún dato de los niños: esos datos se guardan solo en cada tableta.
   - Pulse **Create repository**.
3. En el repositorio nuevo, pulse **uploading an existing file** (o **Add file › Upload files**).
4. Arrastre **todo el contenido de esta carpeta**, incluida la carpeta `iconos`. Si `.nojekyll` no aparece porque está oculto, súbalo aparte. Pulse **Commit changes**.
5. Vaya a **Settings › Pages**. En *Build and deployment*:
   - Source: **Deploy from a branch**
   - Branch: **main** y carpeta **/ (root)**
   - Pulse **Save**.
6. Espere de 1 a 3 minutos y recargue esa página. Aparecerá la dirección de la app:
   **`https://NOMBRE-DE-LA-CUENTA.github.io/cual-es/`**

## Instalar en cada tableta o celular

1. Abra la dirección en **Chrome**, con internet.
2. Espere unos segundos a que la app termine de cargar.
3. Instálela de una de estas formas:
   - En **Ajustes › Esta app**, pulse **Instalar en este dispositivo**.
   - O use el menú de Chrome (⋮) **› Instalar app** (o **Agregar a pantalla principal**).
4. Desde ese momento se abre con su icono, en pantalla completa y **sin internet**.

### En iPad
1. Abra la dirección en **Safari** (en iPad, Chrome no permite instalarla).
2. Toque **Compartir** (el cuadro con una flecha hacia arriba) › **Agregar a pantalla de inicio** › **Agregar**.
3. Use siempre el icono de la pantalla de inicio: ahí se guardan las fichas y funciona sin internet. Safari guarda aparte los datos de la página abierta en el navegador.
4. La copia completa y el CSV se guardan con la hoja **Compartir** (Guardar en Archivos, Drive o correo).
5. Si una grabación de voz hecha en una tableta Android no suena en el iPad, la app dice esa consigna con la voz del iPad.

## Cómo se usa cada día

- **Al abrir, la app empieza siempre con la sesión de presentación** (ficha INICIO), que tiene 4 juegos sin escuchar (moneda o billete, igual a igual, ¿cuál es igual? y encuentra en la mesa), sin ningún sonido, y como premio, burbujas para reventar.
- **Para configurar:** mantenga presionado el **candado** de la esquina inferior izquierda durante 3 segundos y escriba el PIN del docente. El PIN inicial es **1234**; cámbielo en Ajustes.
- Al terminar el premio, la presentación vuelve a empezar con los 4 juegos en **otro orden**, para que el niño no se aprenda la secuencia.
- En el panel del docente, la barra de abajo tiene todo: **1 Conocer al niño** (ficha con preguntas), **2 Preparar la sesión**, **3 Jugar** y **Ajustes**. Arriba quedan Progreso, Banco de piezas y Fichas físicas.
- El panel empieza **sin fichas**: cada niño se agrega con **+ Nueva ficha**. Las fichas se borran con **Borrar fichas** (en la lista) o **Borrar esta ficha** (dentro de la ficha). La ficha de presentación (INICIO) no aparece en la lista porque es interna y fija.

## Publicar una versión nueva

1. En el repositorio, pulse **Add file › Upload files** y suba los archivos nuevos (`index.html` y `sw.js`, como mínimo). GitHub reemplaza los que tienen el mismo nombre.
2. Pulse **Commit changes** y espere 1 a 3 minutos.
3. La próxima vez que cada tableta abra la app con internet, aparecerá arriba del panel del docente: **«Hay una versión nueva de la app · Actualizar ahora»**.

Los datos de los niños **no se pierden** al actualizar.

## Datos y privacidad

- Todo lo que se registra (fichas con código, sesiones, fotos agregadas, grabaciones) queda **solo en el navegador de esa tableta**. No se envía a GitHub ni a ningún servidor.
- Si se desinstala la app o se borran los datos de Chrome, se pierden esos datos. Por eso se hace el **respaldo semanal**: Ajustes › Copia completa, y el archivo se guarda en el Drive del centro.
- Al instalarla, la app pide al navegador que no borre sus datos para liberar espacio.
- En esta cuenta de GitHub no publique otras apps que se usen en las mismas tabletas. Las páginas de una misma cuenta comparten el espacio de guardado del navegador.

## Créditos y licencias

- **Letra:** Print Clearly, de Blue Vinyl Fonts (Jess Latham). Licencia Blue Vinyl v1.00: uso gratuito privado y comercial, e incrustación web permitida. Ver `LICENCIA-FUENTE.txt`. Se agregaron algunos signos que la letra no traía (→ ▶ ✓ ✕ ● ■ ≈ · ⌫) y se corrigieron « » [ ] \ ^ € ‡, que venían mal ubicados en el archivo original.
- **Fotos de billetes y monedas:** tomadas para el centro, solo con fines didácticos. Los billetes se muestran por una sola cara y en las fichas se imprimen a menos del 75 % del tamaño real, con la franja «MATERIAL DIDÁCTICO».
