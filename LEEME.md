# Tablero de desarrollos

Tablero web para planificar los desarrollos tecnológicos de un equipo. Funciona en computador y celular, sin cuentas y sin instalar nada.

## 1. Publicarlo en GitHub (unos 5 minutos)

1. Descomprime el zip en tu computador.
2. Entra a github.com con tu cuenta y crea un repositorio nuevo (**New repository**). Nombre sugerido: `roadmap`. Déjalo en **Public**: GitHub Pages es gratis solo en repositorios públicos.
3. En el repositorio vacío, elige **uploading an existing file** y arrastra **todos los archivos de la carpeta** (los archivos, no la carpeta). `index.html` debe quedar en la raíz. Presiona **Commit changes**.
4. Ve a **Settings**, luego **Pages**. En **Source** elige **Deploy from a branch**; en **Branch** elige `main` y `/ (root)`. Presiona **Save**.
5. Espera uno o dos minutos y recarga esa página. Aparecerá la dirección pública: `https://TU-USUARIO.github.io/roadmap/`

El repositorio solo contiene la aplicación. Los desarrollos que se ingresan **nunca** se guardan en GitHub.

## 2. Compartir un mismo tablero con el equipo

Sin este paso, cada persona ve un tablero propio, guardado en su navegador. Con él, todos editan el mismo y los cambios aparecen al instante. Lo hace **una sola persona, una vez**. Necesita una cuenta de Google; el resto del equipo no necesita ninguna.

1. Entra a https://console.firebase.google.com y crea un proyecto. No hace falta activar Analytics ni ingresar una tarjeta (plan Spark).
2. En el menú, abre **Databases & Storage > Realtime Database** y presiona **Create database**. Ojo: es *Realtime Database*, no *Firestore*.
3. Elige una ubicación y luego **Locked mode** (modo bloqueado).
4. Copia la dirección de la base, que aparece en la pestaña **Data**. Es parecida a `https://mi-proyecto-default-rtdb.firebaseio.com`.
5. En la aplicación publicada, presiona **Solo en este dispositivo** (en celular, **Compartir**) y abre **Crear el tablero compartido**. Pega la dirección.
6. Presiona **Copiar reglas**. En Firebase, abre la pestaña **Rules**, borra todo, pega y presiona **Publish**.
7. Vuelve a la aplicación y presiona **Activar tablero compartido**. Se suben los desarrollos que ya tengas.
8. Presiona **Copiar enlace** y envíalo al equipo. Quien lo abra queda conectado en ese dispositivo.

Haz los pasos 5 a 7 sin cerrar ni recargar la página: las reglas llevan una clave que se genera en ese momento.

El plan gratuito incluye 1 GB de datos, 10 GB de descarga al mes y 100 conexiones simultáneas, mucho más de lo que ocupa un tablero así.

## 3. Instalarlo en el celular

- **Android (Chrome):** abre el enlace del equipo y luego menú ⋮ > **Agregar a la pantalla principal** o **Instalar aplicación**.
- **iPhone (Safari):** abre la dirección y luego Compartir > **Agregar a inicio**. La primera vez que abras el ícono, si dice **Compartir** en vez de **Equipo**, presiónalo y pega ahí el enlace del equipo.

Para mover una tarjeta en el celular, mantenla presionada un momento y arrástrala. También puedes tocarla y cambiar su **Estado**.

## 4. Seguridad: leer antes de cargar información del trabajo

- **El enlace del equipo es la llave.** Quien lo tenga puede ver, editar y eliminar. No lo publiques ni lo subas a GitHub.
- **Si el enlace se filtra o alguien deja el equipo:** en un dispositivo conectado, presiona **Equipo conectado > Desconectar** (queda una copia ahí) y repite los pasos 4 a 8. Al publicar las reglas nuevas, el enlace anterior deja de funcionar. Los demás dispositivos deben desconectarse y abrir el enlace nuevo.
- Los datos compartidos quedan en servidores de Google, fuera de la red institucional. **Valida el uso con el área de informática o seguridad de la información.** No ingreses cifras no publicadas, datos de informantes ni contraseñas: solo nombres, plazos y observaciones de gestión.
- **Respaldo:** en **Datos > Descargar respaldo**, idealmente una vez por semana. No hay historial de versiones: lo eliminado solo se puede deshacer durante unos segundos.

## 5. Seguir corrigiendo la aplicación

Todo está en `index.html`, con secciones numeradas. Lo más común:

| Qué cambiar | Dónde |
|---|---|
| Equipos predeterminados | Sección 3, línea `EQUIPOS` |
| Nombres de los estados | Sección 3, `ESTADOS` y `ESTADO1` |
| Porcentaje de avance por estado | Sección 3, `AVANCE` |
| Colores (modo claro y modo oscuro) | Sección 1 |
| Feriados | Sección 4, función `feriados` |

**Directo en GitHub:** abre `index.html`, presiona el lápiz, edita y presiona **Commit changes**. La página se actualiza en un par de minutos, sin tocar los datos.

**Con Claude:** adjunta `index.html` y escribe:

> Esta es una aplicación web de un solo archivo, publicada en GitHub Pages. Haz este cambio: [describe el cambio]. Mantén todo lo demás igual, conserva el formato de los datos guardados y la sincronización, y devuélveme el index.html completo.

Luego reemplaza el archivo en GitHub con **Add file > Upload files**.

**Para que otra persona también pueda publicar cambios:** en el repositorio, **Settings > Collaborators > Add people**. Debe tener cuenta de GitHub.

**Para publicar una versión nueva:** descomprime el zip, entra al repositorio, **Add file > Upload files**, arrastra todos los archivos y presiona **Commit changes**. Los que tienen el mismo nombre se reemplazan. Los desarrollos ya ingresados no se tocan.

## 6. Cómo calcula

- **Plazos:** días hábiles, sin fines de semana ni feriados nacionales de Chile. Una semana son 5 días hábiles. No considera feriados regionales ni los que se creen por ley a futuro.
- **Avance del roadmap:** Por desarrollar 0 %, En desarrollo 33 %, En revisión 67 %, Finalizado 100 %. El de cada equipo es el promedio simple de sus desarrollos. Refleja la etapa, no las horas trabajadas.
- **Replanificar:** un desarrollo a la vez por equipo (se puede desactivar), primero la prioridad más alta, sin empezar antes de que terminen sus dependencias. Lo que bloquea a un desarrollo prioritario se adelanta con él. Lo que está «Por estimar» no recibe fechas. Muestra la propuesta antes de aplicarla.

## 7. Si la página no abre en un computador

- **Muestra «La red está demorando la carga»:** el archivo llegó a medias. Reintenta. Si con los datos del celular funciona y en la oficina no, la red institucional lo está frenando: pide a informática que permita `TU-USUARIO.github.io` y la dirección de tu base de Firebase.
- **Muestra «No se pudo abrir el tablero»:** prueba otro navegador y guarda una foto del detalle técnico que aparece ahí.
- **Se ve la versión anterior:** recarga con Ctrl + F5.
- **La página abre, pero el equipo dice «Sin conexión»:** la red bloquea Firebase. Lo que edites queda guardado en ese navegador y se envía cuando haya conexión.

La tipografía Figtree se distribuye con licencia SIL OFL (ver `figtree-licencia.txt`).
