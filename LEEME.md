# Entrenador de formulación orgánica

Herramienta para practicar la formulación y la nomenclatura de química orgánica: se construye la molécula pieza a pieza o se escribe su nombre. Sin cuentas: el progreso se guarda solo en el navegador.

Nomenclatura según las recomendaciones de la IUPAC de 2013.

- **Familias:** alcanos, alquenos, alquinos, alcoholes, aldehídos, cetonas, ácidos, halogenuros, éteres, ésteres, aminas, amidas, nitrilos, ciclos (del ciclopropano al ciclohexano, con ramas, –OH, =O o un doble enlace), bencenos y compuestos con dos grupos funcionales. No hay cursos: cada familia tiene su casilla, con atajos «Básicas» y «Todas», y se pueden quitar las ramificaciones. 677 moléculas revisadas.
- **Formular:** un constructor de piezas («Modelo para contar enlaces»). Los H se ponen solos, las ramas son carbonos de verdad, hay piezas de puente (–O–, –NH–) y de ciclo (de 3 a 6 carbonos y benceno) y la fórmula semidesarrollada se escribe en vivo. Un átomo con enlaces de más se marca en rojo al momento, sin esperar a comprobar y sin quitar racha.
- **Nombrar:** estructura semidesarrollada (con «Fórmulas esquemáticas al nombrar» alterna con la esquemática), a veces dibujada con la cadena principal doblada.
- **Corrección:** se comparan moléculas, no textos. Verde (también los nombres tradicionales que la IUPAC admite: acetona, tolueno…), ámbar (norma antigua: «3-metil-2-butanol», «butanona»; el profe puede pasarlo a verde en Ajustes) y rojo con diagnóstico cuando es seguro (cadena principal, numeración, orden alfabético, otra molécula).
- **Ver por qué:** dos montajes (lo tuyo en rojo, la cadena principal en dorado y numerada), tres pasos y tres vistas: semidesarrollada, esquemática y 3D que se puede girar.
- **No salen** moléculas en las que la regla de cadena de 2013 y la antigua dan nombres distintos.
- **Modos:** Practicar, Reto y Clase.
- **Hoja:** hoja A4 para imprimir o guardar en PDF, en blanco y negro, con las familias marcadas. De 10 a 30 ejercicios (mitad formular, mitad nombrar), modelos A y B con las mismas familias en el mismo orden y moléculas distintas, soluciones aparte (con otras formas válidas y la norma antigua) y un código de 4 letras que reproduce la hoja.

Enlaces: `?familias=alcoholes,cetonas` (o `familias=todas`) `&sentido=formular|nombrar|ambos&esq=1&antigua=1&h=0&ramas=0`, `?modo=reto|clase`, `?modo=hoja&codigo=K7M2&n=20&ab=0&sol=0&otras=0`, `?ej=3-metilbutan-2-ol` (nombre exacto del banco), `&vista=esq`, `&trampa=1`.

Familias: `alcanos`, `alquenos`, `alquinos`, `alcoholes`, `aldehidos`, `cetonas`, `acidos`, `halogenuros`, `eteres`, `esteres`, `aminas`, `amidas`, `nitrilos`, `ciclos`, `bencenos`, `dos`.

Archivos:

- `css/entrenador.css`: estilos de base (cabecera, tarjeta, botones); `css/organica.css`: lo propio de la orgánica.
- `js/org-quimica.js`: moléculas como grafos; pone nombre a una molécula, lee un nombre y lo convierte en molécula, compara y corrige.
- `js/org-datos.js`: el banco, generado con `herramientas/gen-organica.js` (lista revisada a mano; cada nombre se lee y se vuelve a nombrar) y `herramientas/geo3d.py` (forma 3D con RDKit).
- `js/org-dibujo.js`: constructor, estructuras semidesarrollada y esquemática y visor 3D.
- `js/org-app.js`: interfaz. `js/org-hoja.js`: hoja imprimible.
- `js/org-lengua.js`, `i18n.js` (del almacén común) y `js/i18n-xx.js`: idiomas (ver abajo).
- `herramientas/probar-organica.js`: pruebas del motor (`node herramientas/probar-organica.js`).
- `herramientas/capturas-organica.mjs`: prueba en escritorio y móvil con capturas.

Letra Fredoka (SIL Open Font License).

## Formato de SimulaCiencia

- `css/simulaciencia.css` y `js/simulaciencia.js`: lo común con SimulaCiencia (cuatro temas en Ajustes, cabecera, ayuda «?», enlace para clase 🔗, sello en vertical). Son iguales en los dos entrenadores (inorgánica y orgánica): si se cambian, se copian a los dos. Estadísticas sin cookies (GoatCounter) cargadas del almacén común (`simulacion-comun/v1/estadisticas.js`), igual que en las simulaciones.
- `app/` y `sw.js`: el entrenador se puede instalar como aplicación. Un manifiesto por idioma (`app/manifiesto-<lang>.webmanifest`, el `index.html` elige el de `?lang=`) y los iconos. `sw.js` guarda una copia para usarlo sin conexión (primero la red, luego la copia): si se añade o se quita un archivo, se cambia su lista `ARCHIVOS` y se sube la versión de `CACHE`. «Instalar en este dispositivo» aparece en Ajustes (código en `js/simulaciencia.js`).

Tema por enlace: `?tema=oscuro|claro|simulaciencia|contraste`. Licencias: código MIT (`LICENSE`), contenido CC BY-SA 4.0 (`LICENSE-CONTENT.md`).

## Idiomas

Español (por defecto), inglés, catalán, valenciano, euskera, gallego y portugués de Brasil, con `?lang=en|ca|va|eu|gl|pt` (lo mismo que las simulaciones de SimulaCiencia). El enlace para clase y el de la hoja guardan el idioma.

- `i18n.js`: el de las simulaciones, cargado del almacén común (`https://simulaciencia.es/simulacion-comun/v1/i18n.js`). Los textos de la interfaz y de las explicaciones se escriben en español y `js/i18n-xx.js` da su traducción (clave = texto en español).
- `js/org-lengua.js`: el motor pone nombre y lee nombres en español; este archivo pasa el nombre español al idioma activo (raíces, sufijos, «ácido X» / «X acid» / «azido X», ésteres, benceno, tolueno…) y el nombre que escribe el alumnado al español. El orden alfabético de los prefijos se hace con los nombres del idioma («chloro» antes que «cyano»). En euskera, si falta el artículo final (-a) se da por bueno con una nota.
- Teclas rápidas de Nombrar adaptadas a cada idioma (por ejemplo, «ane», «ene», «yne» en inglés).
- Prueba: `node herramientas/probar-organica.js` (español). Los 677 nombres del banco se generan y se vuelven a leer bien en los siete idiomas.
