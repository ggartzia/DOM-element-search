# El DOM: buscar y modificar

Material de clase de DWEC con un menú inicial y dos apartados, cada uno con
laboratorio interactivo, resumen teórico, ejercicios con solución y fichero
de práctica. Basta con abrir `index.html` en el navegador: no necesita servidor.

## Estructura

```
el-dom-buscar-y-modificar/
├── index.html                       Menú inicial con enlaces a todas las secciones
├── buscar.html                      4. Buscar elementos
├── modificar.html                   5. Crear y modificar elementos
├── css/
│   ├── base.css                     Variables de color, tipografía y estilos generales
│   ├── menu.css                     Portada, árbol DOM y tarjetas del menú
│   ├── cabecera.css                 Barra entre páginas, título e índice
│   ├── laboratorio.css              Tablón de ejemplo, consola, pestañas y botones
│   ├── contenido.css                Resumen teórico: tablas, avisos, diagramas
│   └── ejercicios.css               Tarjetas de ejercicios y soluciones
├── js/
│   ├── utilidades.js                Funciones comunes: mostrar resultados, marcar, pestañas
│   ├── laboratorio-buscar.js        Botones del laboratorio de buscar.html
│   ├── laboratorio-modificar.js     Botones del laboratorio de modificar.html
│   ├── datos-ejercicios-buscar.js   Enunciados y soluciones del apartado 4
│   ├── datos-ejercicios-modificar.js  Enunciados y soluciones del apartado 5
│   └── ejercicios.js                Pinta los ejercicios (el mismo para las dos páginas)
└── practica/
    ├── buscar-elementos.html        Fichero para el alumnado del apartado 4
    └── crear-modificar.html         Fichero para el alumnado del apartado 5
```

## Orden de los scripts

Son scripts normales (no módulos) para que funcionen abriendo el fichero
directamente. Cada página carga cuatro, y el orden importa:

1. `utilidades.js`
2. `laboratorio-buscar.js` o `laboratorio-modificar.js`
3. `datos-ejercicios-buscar.js` o `datos-ejercicios-modificar.js`
4. `ejercicios.js`

## Añadir un ejercicio

En el fichero de datos de la página, añade un objeto a la lista del nivel:

```js
{
	enunciado: "Texto del enunciado (admite <code>HTML</code>).",
	solucion: `
		const x = document.querySelector(".anuncio");
		console.log(x);
	`,
	explicacion: "Opcional."
}
```

La numeración se calcula sola. Recuerda añadir también el enunciado como
comentario en el fichero de `practica/` correspondiente.

## Añadir un apartado nuevo

1. Copia `modificar.html` con otro nombre y cambia su contenido.
2. Crea su `js/laboratorio-….js` y su `js/datos-ejercicios-….js`.
3. Añade el enlace en la barra de las tres páginas (`.barra-temas`) y una
   tarjeta nueva en `index.html`.
