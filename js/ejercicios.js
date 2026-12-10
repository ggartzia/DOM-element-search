/* ================================================================
   EJERCICIOS
   Pinta en la página los ejercicios de js/datos-ejercicios.js.
   Necesita: js/utilidades.js y js/datos-ejercicios.js
   ================================================================ */


/**
 * Quita la sangría común de un texto escrito con template literal,
 * para que las soluciones se vean alineadas a la izquierda.
 */
function quitarSangria(texto) {
	const lineas = texto.replace(/^\n/, "").replace(/\n\s*$/, "").split("\n");

	// La sangría mínima de las líneas que no están vacías
	const sangrias = lineas
		.filter(linea => linea.trim() !== "")
		.map(linea => linea.match(/^\t*/)[0].length);
	const minima = Math.min(...sangrias);

	return lineas.map(linea => linea.slice(minima)).join("\n");
}


/**
 * Devuelve el HTML de un ejercicio.
 */
function htmlEjercicio(ejercicio, numero) {
	let html = `
		<div class="ejercicio">
			<p><b>${numero}.</b>${ejercicio.enunciado}</p>
			<details>
				<summary>Ver solución</summary>
				<pre>${escaparHtml(quitarSangria(ejercicio.solucion))}</pre>
	`;

	if (ejercicio.explicacion) {
		html += `<p class="explicacion">${escaparHtml(ejercicio.explicacion)}</p>`;
	}

	html += `
			</details>
		</div>
	`;

	return html;
}


/**
 * Pinta todos los niveles con sus ejercicios, numerados del 1 al final.
 */
function pintarEjercicios() {
	const contenedor = document.getElementById("lista-ejercicios");
	let numero = 0;
	let html = "";

	niveles.forEach(nivel => {
		html += `<h4 class="nivel">${nivel.nombre} <span>${nivel.subtitulo}</span></h4>`;

		nivel.ejercicios.forEach(ejercicio => {
			numero++;
			html += htmlEjercicio(ejercicio, numero);
		});
	});

	contenedor.innerHTML = html;
}

pintarEjercicios();
