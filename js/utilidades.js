/* ================================================================
   UTILIDADES
   Funciones que usa el laboratorio para describir lo que devuelve
   cada búsqueda y mostrarlo en la consola de la página.
   ================================================================ */


// Referencias que se usan en todos los scripts
const documentoEjemplo = document.getElementById("ejemplo");
const salida = document.getElementById("salida");


/**
 * Escapa los caracteres especiales para poder meter texto dentro de HTML
 * sin que el navegador lo interprete como etiquetas.
 */
function escaparHtml(texto) {
	const equivalencias = {
		"&": "&amp;",
		"<": "&lt;",
		">": "&gt;",
		'"': "&quot;",
		"'": "&#39;"
	};
	return String(texto).replace(/[&<>"']/g, caracter => equivalencias[caracter]);
}


/**
 * Devuelve una etiqueta legible de un elemento, al estilo de las DevTools.
 * Ejemplo: <li.anuncio.urgente>  ·  <section#tablon.tablon>
 */
function etiquetaDe(elemento) {
	let etiqueta = "<" + elemento.tagName.toLowerCase();

	if (elemento.id) {
		etiqueta += "#" + elemento.id;
	}

	// Quitamos las clases que pone el propio laboratorio
	const clases = [...elemento.classList].filter(
		clase => clase !== "encontrado" && clase !== "seleccionado"
	);
	if (clases.length > 0) {
		etiqueta += "." + clases.join(".");
	}

	return etiqueta + ">";
}


/**
 * Devuelve el texto de un elemento recortado a 30 caracteres y entre comillas.
 */
function textoCorto(elemento) {
	const texto = elemento.textContent.trim().replace(/\s+/g, " ");

	if (texto === "") {
		return "";
	}
	if (texto.length > 30) {
		return " “" + texto.slice(0, 30) + "…”";
	}
	return " “" + texto + "”";
}


/**
 * Describe cualquier nodo: elementos, nodos de texto y comentarios.
 */
function nombreNodo(nodo) {
	if (nodo instanceof Element) {
		return etiquetaDe(nodo) + textoCorto(nodo);
	}

	if (nodo.nodeType === Node.TEXT_NODE) {
		let texto = nodo.textContent;
		if (texto.length > 12) {
			texto = texto.slice(0, 12) + "…";
		}
		return "#text " + JSON.stringify(texto);
	}

	return "#" + nodo.nodeName.replace("#", "");
}


/**
 * Analiza lo que ha devuelto una búsqueda y prepara:
 *  - html: el texto que se mostrará en la consola
 *  - elementos: los elementos que hay que marcar en amarillo
 */
function describir(resultado) {
	// null: no se ha encontrado nada
	if (resultado === null) {
		return { html: "<b>null</b> — no hay ningún elemento que encaje", elementos: [] };
	}

	if (resultado === undefined) {
		return { html: "<b>undefined</b>", elementos: [] };
	}

	// Textos largos o con varias líneas (innerHTML, outerHTML...): en un bloque
	if (typeof resultado === "string" && (resultado.includes("\n") || resultado.length > 50)) {
		return {
			html: "<b>string</b> (" + resultado.length + " caracteres)" +
				'<pre class="valor">' + escaparHtml(resultado) + "</pre>",
			elementos: []
		};
	}

	// Números, textos cortos y booleanos
	if (typeof resultado !== "object") {
		return {
			html: "<b>" + escaparHtml(JSON.stringify(resultado)) + "</b> (" + typeof resultado + ")",
			elementos: []
		};
	}

	// Un único elemento
	if (resultado instanceof Element) {
		return {
			html: "<b>" + escaparHtml(etiquetaDe(resultado)) + "</b>" + escaparHtml(textoCorto(resultado)),
			elementos: [resultado]
		};
	}

	// Un array de verdad (por ejemplo, tras usar spread y map)
	if (Array.isArray(resultado)) {
		return {
			html: "<b>Array(" + resultado.length + ")</b> " + escaparHtml(JSON.stringify(resultado)),
			elementos: []
		};
	}

	// Un nodo que no es elemento (texto o comentario)
	if (resultado instanceof Node) {
		return { html: "<b>" + escaparHtml(nombreNodo(resultado)) + "</b>", elementos: [] };
	}

	// Una colección: HTMLCollection o NodeList
	if ("length" in resultado) {
		const nodos = [...resultado];
		const tipo = resultado.constructor.name;
		let html = "<b>" + tipo + "(" + resultado.length + ")</b>";

		if (nodos.length === 0) {
			html += " — colección vacía";
		} else {
			const items = nodos.map(nodo => "<li>" + escaparHtml(nombreNodo(nodo)) + "</li>");
			html += '<ol start="0">' + items.join("") + "</ol>";
		}

		return {
			html: html,
			elementos: nodos.filter(nodo => nodo instanceof Element)
		};
	}

	return { html: "<b>" + escaparHtml(resultado.constructor.name) + "</b>", elementos: [] };
}


/**
 * Ejecuta una búsqueda, muestra el código y el resultado en la consola
 * y marca en amarillo los elementos encontrados.
 *
 * @param {string}   codigo   El código que se enseña al alumnado
 * @param {Function} busqueda La función que lo ejecuta de verdad
 */
function mostrar(codigo, busqueda) {
	let descripcion;

	try {
		descripcion = describir(busqueda());
	} catch (error) {
		descripcion = {
			html: '<b class="error">' + escaparHtml(error.name) + "</b> " + escaparHtml(error.message),
			elementos: []
		};
	}

	marcarEncontrados(descripcion.elementos);

	salida.innerHTML =
		"<code>" + escaparHtml(codigo) + "</code>" +
		'<div class="resultado">→ ' + descripcion.html + "</div>";
}


/**
 * Quita las marcas amarillas anteriores y marca los elementos indicados,
 * solo si están dentro del documento de ejemplo.
 */
function marcarEncontrados(elementos) {
	documentoEjemplo.querySelectorAll(".encontrado").forEach(elemento => {
		elemento.classList.remove("encontrado");
	});

	elementos.forEach(elemento => {
		if (documentoEjemplo.contains(elemento)) {
			elemento.classList.add("encontrado");
		}
	});
}


/**
 * Muestra un mensaje en la consola sin ejecutar nada.
 */
function mostrarMensaje(codigo, mensaje) {
	salida.innerHTML =
		(codigo ? "<code>" + escaparHtml(codigo) + "</code>" : "") +
		'<div class="resultado">' + mensaje + "</div>";
}


/**
 * Crea un botón que, al pulsarlo, ejecuta y muestra una búsqueda.
 */
function crearBoton(codigo, busqueda) {
	const boton = document.createElement("button");
	boton.className = "boton";
	boton.textContent = codigo;
	boton.addEventListener("click", () => mostrar(codigo, busqueda));
	return boton;
}


/**
 * Hace funcionar las pestañas de la consola: al pulsar una, muestra su panel
 * y oculta los demás. Si se pasa una función, se llama con el id del panel.
 */
function prepararPestanas(alCambiar) {
	const pestanas = document.querySelectorAll(".pestanas button");

	pestanas.forEach(pestana => {
		pestana.addEventListener("click", () => {
			pestanas.forEach(otra => {
				const activa = otra === pestana;
				otra.setAttribute("aria-selected", activa);
				document.getElementById(otra.dataset.panel).hidden = !activa;
			});

			if (alCambiar) {
				alCambiar(pestana.dataset.panel);
			}
		});
	});
}


/**
 * Añade a un panel un subtítulo para separar grupos de botones.
 */
function crearSubtitulo(panel, texto) {
	const subtitulo = document.createElement("h4");
	subtitulo.textContent = texto;
	panel.append(subtitulo);
}


/**
 * Tablas apilables en el móvil: copia el título de cada columna
 * en el atributo data-etiqueta de sus celdas (lo usa contenido.css).
 */
function etiquetarTablas() {
	document.querySelectorAll(".tabla-apilable").forEach(tabla => {
		const titulos = [...tabla.rows[0].cells].map(celda => celda.textContent);

		tabla.querySelectorAll("tbody tr").forEach(fila => {
			[...fila.cells].forEach((celda, i) => {
				celda.dataset.etiqueta = titulos[i] || "";
			});
		});
	});
}

etiquetarTablas();
