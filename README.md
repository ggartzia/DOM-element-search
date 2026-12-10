# DOM: buscar elementos

Página de clase con laboratorio interactivo, resumen teórico y ejercicios.
Basta con abrir `index.html` en el navegador: no necesita servidor.

## Estructura

```
dom-buscar-elementos/
├── index.html                 Estructura de la página (sin estilos ni scripts dentro)
├── css/
│   ├── base.css               Variables de color, tipografía y estilos generales
│   ├── cabecera.css           Título e índice de secciones
│   ├── laboratorio.css        Tablón de ejemplo, consola, pestañas y botones
│   ├── contenido.css          Resumen teórico: tablas, avisos, familia de nodos
│   └── ejercicios.css         Tarjetas de ejercicios y soluciones
└── js/
    ├── utilidades.js          Describe lo que devuelve cada búsqueda y lo muestra
    ├── laboratorio.js         Botones de cada pestaña, selección y demo viva/estática
    ├── datos-ejercicios.js    Enunciados y soluciones (para editar ejercicios, solo este)
    └── ejercicios.js          Pinta los ejercicios en la página
```

## Orden de los scripts

Son scripts normales (no módulos) para que funcionen abriendo el fichero
directamente. Cada uno usa lo que define el anterior, así que el orden de
los `<script>` al final de `index.html` importa:

1. `utilidades.js`
2. `laboratorio.js`
3. `datos-ejercicios.js`
4. `ejercicios.js`

## Añadir un ejercicio

En `js/datos-ejercicios.js`, añade un objeto a la lista del nivel que quieras:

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

La numeración se calcula sola.
