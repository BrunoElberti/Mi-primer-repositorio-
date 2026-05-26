necesito construir una mini-app web de lista de tareas

ANTES de tocar hacer o escribir codigo: armame un plan numerado de los pasos que vas a seguir, que archivo creas en cada uno de los pasos, y que posibles riesgos identificas. NO escribas codigo todavia

como se va a conformar:

- HTML + CSS + Javascript vanilla (nada de frameworks).
- permite agregar una tarea, marcarla como hecha, eliminarla.
- persiste con localstorage
- 3 archivos: index.html, styles.css, app.js

PASO 1

apliquemos el paso 1 del plan: Crear index.html con estructura semantica (header, main, footer) y los elementos que nesecitamos:

- input para escribir la tarea
- botón de agregar
- <ul> para listar las tareas, donde aparecen.
- link al CSS y al JS

MOSTRAME EL DIFF ANTES DE APLICAR

PASO 2

Crear styles.css — Estilos limpios y funcionales para la lista de tareas.

- fuente sans-serif del sistema

- contenedor central de máx 480px

- las tareas como tarjetas con padding y borde sutil

- una variante visual para las tareas "hechas" (gris + tachado)

- mobile-friendly por default.

Después abrime `index.html` en el navegador.

PASO 3

Ahora `app.js`. Comportamiento:

- al click en "agregar", leer el input, validar que
  no esté vacío, agregar la tarea a una lista en memoria
  y re-renderizar.
- click en una tarea: marca como hecha (toggle).
- click en "x" al lado: la elimina.
- por ahora SIN localStorage — eso lo agregamos
  en la iteración siguiente.

Explicame lo que escribiste, sección por sección.

PASO 4

Ahora agregale persistencia con localStorage:

- al iniciar, leer las tareas guardadas y mostrarlas

- después de CADA cambio (agregar, toggle, eliminar)

  guardar la lista actualizada.

Que la lectura inicial sea defensiva (si no hay nada, arranca con array vacío sin tirar error).

Mostrame el diff. Después refresco el navegador y pruebo que sobreviva al reload.
