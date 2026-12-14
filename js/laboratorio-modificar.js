/* ================================================================
   LABORATORIO · CREAR Y MODIFICAR
   Genera los botones de cada pestaña. Cada botón cambia de verdad
   el tablón de ejemplo; «Reiniciar tablón» lo deja como al principio.
   Necesita: js/utilidades.js
   ================================================================ */


/* ----------------------------------------------------------------
   PREPARACIÓN
   ---------------------------------------------------------------- */

// Guardamos el HTML original para poder reiniciar el tablón
const tablonOriginal = documentoEjemplo.innerHTML;

// Los elementos se buscan cada vez (no se guardan en variables)
// porque al reiniciar el tablón se crean nodos nuevos.
function buscar(selector) {
	return document.querySelector(selector);
}


/**
 * Ejecuta una modificación y la muestra en la consola.
 * La función «accion» hace el cambio y devuelve el elemento (o la lista
 * de elementos) que hay que marcar en amarillo, o nada.
 */
function ejecutar(codigo, accion) {
	try {
		const afectado = accion();
		let lista = [];

		if (afectado instanceof Element) {
			lista = [afectado];
		} else if (afectado) {
			lista = [...afectado];
		}

		marcarEncontrados(lista);

		let mensaje = "✔ Hecho.";
		if (lista.length === 1) {
			mensaje += " Se marca " + escaparHtml(etiquetaDe(lista[0])) + ".";
		}
		mostrarMensaje(codigo, mensaje);

	} catch (error) {
		mostrarMensaje(codigo, '<b class="error">' + escaparHtml(error.name) + "</b> " + escaparHtml(error.message));
	}
}


/**
 * Crea un botón que ejecuta una modificación.
 * La etiqueta es el texto del botón; el código, lo que se enseña en la consola.
 */
function crearBotonCambio(etiqueta, codigo, accion) {
	const boton = document.createElement("button");
	boton.className = "boton";
	boton.textContent = etiqueta;
	boton.addEventListener("click", () => ejecutar(codigo, accion));
	return boton;
}


/**
 * Crea un anuncio nuevo sin usar innerHTML.
 */
function crearAnuncio(titulo, texto) {
	const li = document.createElement("li");
	li.className = "anuncio";
	li.dataset.cat = "aviso";

	const h3 = document.createElement("h3");
	h3.textContent = titulo;

	const p = document.createElement("p");
	p.textContent = texto;

	li.append(h3, p);
	return li;
}


/**
 * Crea una pequeña etiqueta discontinua para ver dónde se inserta algo.
 */
function crearMarca(texto) {
	const marca = document.createElement("span");
	marca.className = "marca";
	marca.textContent = texto;
	return marca;
}


/* ----------------------------------------------------------------
   PESTAÑA «LEER»
   ---------------------------------------------------------------- */

const panelLeer = document.getElementById("panel-leer");

const intro = document.createElement("p");
intro.innerHTML = 'Con <code>const anuncio = document.querySelector(\'[data-cat="venta"]\')</code>. ' +
	"Su párrafo tiene un precio oculto con <code>display: none</code>.";
panelLeer.append(intro);

const lecturas = [
	["anuncio.innerHTML",                    () => buscar('[data-cat="venta"]').innerHTML],
	["anuncio.outerHTML",                    () => buscar('[data-cat="venta"]').outerHTML],
	["anuncio.textContent",                  () => buscar('[data-cat="venta"]').textContent],
	['anuncio.querySelector("p").textContent', () => buscar('[data-cat="venta"] p').textContent],
	['anuncio.querySelector("p").innerText',   () => buscar('[data-cat="venta"] p').innerText]
];

lecturas.forEach(([codigo, leer]) => {
	panelLeer.append(crearBoton(codigo, leer));
});


/* ----------------------------------------------------------------
   PESTAÑA «ESCRIBIR»
   ---------------------------------------------------------------- */

const panelEscribir = document.getElementById("panel-escribir");

crearSubtitulo(panelEscribir, "Texto frente a HTML (sobre el primer título)");

panelEscribir.append(
	crearBotonCambio(
		'h3.textContent = "<em>Importante</em>"',
		'const h3 = document.querySelector(".anuncio h3");\nh3.textContent = "<em>Importante</em>";',
		() => {
			const h3 = buscar(".anuncio h3");
			h3.textContent = "<em>Importante</em>";
			return h3;
		}
	),
	crearBotonCambio(
		'h3.innerHTML = "<em>Importante</em>"',
		'const h3 = document.querySelector(".anuncio h3");\nh3.innerHTML = "<em>Importante</em>";',
		() => {
			const h3 = buscar(".anuncio h3");
			h3.innerHTML = "<em>Importante</em>";
			return h3;
		}
	),
	crearBotonCambio(
		'h2.textContent = "Tablón de 2º DAW"',
		'document.querySelector("#tablon h2").textContent = "Tablón de 2º DAW";',
		() => {
			const h2 = buscar("#tablon h2");
			h2.textContent = "Tablón de 2º DAW";
			return h2;
		}
	)
);

crearSubtitulo(panelEscribir, "Crear");

panelEscribir.append(
	crearBotonCambio(
		"createElement + append",
		'const li = document.createElement("li");\n' +
		'li.className = "anuncio";\n' +
		'const h3 = document.createElement("h3");\n' +
		'h3.textContent = "Excursión a Tknika";\n' +
		'li.append(h3, "Salimos a las 9:00");\n' +
		'document.querySelector(".anuncios").append(li);',
		() => {
			const li = document.createElement("li");
			li.className = "anuncio";
			const h3 = document.createElement("h3");
			h3.textContent = "Excursión a Tknika";
			li.append(h3, "Salimos a las 9:00");
			buscar(".anuncios").append(li);
			return li;
		}
	)
);

crearSubtitulo(panelEscribir, "Eliminar y vaciar");

panelEscribir.append(
	crearBotonCambio(
		'anuncioAviso.remove()',
		'document.querySelector(\'[data-cat="aviso"]\').remove();',
		() => {
			buscar('[data-cat="aviso"]').remove();
		}
	),
	crearBotonCambio(
		"ul.lastElementChild.remove()",
		'document.querySelector(".anuncios").lastElementChild.remove();',
		() => {
			buscar(".anuncios").lastElementChild.remove();
		}
	),
	crearBotonCambio(
		"tbody.replaceChildren()",
		'document.querySelector(".examenes tbody").replaceChildren();',
		() => {
			const tbody = buscar(".examenes tbody");
			tbody.replaceChildren();
			return tbody;
		}
	),
	crearBotonCambio(
		"tbody.replaceChildren(fila)",
		'const fila = document.createElement("tr");\n' +
		'const modulo = document.createElement("td");\n' +
		'const fecha = document.createElement("td");\n' +
		'modulo.textContent = "Frameworks";\n' +
		'fecha.textContent = "20/12";\n' +
		'fila.append(modulo, fecha);\n' +
		'document.querySelector(".examenes tbody").replaceChildren(fila);',
		() => {
			const fila = document.createElement("tr");
			const modulo = document.createElement("td");
			const fecha = document.createElement("td");
			modulo.textContent = "Frameworks";
			fecha.textContent = "20/12";
			fila.append(modulo, fecha);
			buscar(".examenes tbody").replaceChildren(fila);
			return fila;
		}
	)
);


/* ----------------------------------------------------------------
   PESTAÑA «INSERTAR»
   ---------------------------------------------------------------- */

const panelInsertar = document.getElementById("panel-insertar");

crearSubtitulo(panelInsertar, "insertAdjacentHTML sobre el primer anuncio");

["beforebegin", "afterbegin", "beforeend", "afterend"].forEach(posicion => {
	panelInsertar.append(
		crearBotonCambio(
			posicion,
			'const anuncio = document.querySelector(".anuncio");\n' +
			'anuncio.insertAdjacentHTML("' + posicion + '", \'<span class="marca">' + posicion + "</span>');",
			() => {
				const anuncio = buscar(".anuncio");
				anuncio.insertAdjacentHTML(posicion, '<span class="marca">' + posicion + "</span>");
				return anuncio;
			}
		)
	);
});

crearSubtitulo(panelInsertar, "Los métodos equivalentes (con nodos o texto)");

const metodos = [
	["before",  "antes del li"],
	["prepend", "primer hijo"],
	["append",  "último hijo"],
	["after",   "después del li"]
];

metodos.forEach(([metodo, texto]) => {
	panelInsertar.append(
		crearBotonCambio(
			"anuncio." + metodo + "(marca)",
			'const anuncio = document.querySelector(".anuncio");\n' +
			"anuncio." + metodo + '(crearMarca("' + metodo + '()"));   // ' + texto,
			() => {
				const anuncio = buscar(".anuncio");
				anuncio[metodo](crearMarca(metodo + "()"));
				return anuncio;
			}
		)
	);
});

panelInsertar.append(
	crearBotonCambio(
		'h3.append(" ✓")',
		'document.querySelector(".anuncio h3").append(" ✓");   // también acepta texto',
		() => {
			const h3 = buscar(".anuncio h3");
			h3.append(" ✓");
			return h3;
		}
	)
);

crearSubtitulo(panelInsertar, "Mover y clonar");

panelInsertar.append(
	crearBotonCambio(
		"ul.append(ul.firstElementChild)",
		'const ul = document.querySelector(".anuncios");\n' +
		"ul.append(ul.firstElementChild);   // no se copia: se mueve al final",
		() => {
			const ul = buscar(".anuncios");
			ul.append(ul.firstElementChild);
			return ul.lastElementChild;
		}
	),
	crearBotonCambio(
		"cloneNode(true)",
		'const ul = document.querySelector(".anuncios");\n' +
		"ul.append(ul.firstElementChild.cloneNode(true));",
		() => {
			const ul = buscar(".anuncios");
			ul.append(ul.firstElementChild.cloneNode(true));
			return ul.lastElementChild;
		}
	),
	crearBotonCambio(
		"cloneNode(false)",
		'const ul = document.querySelector(".anuncios");\n' +
		"ul.append(ul.firstElementChild.cloneNode(false));   // el <li> sin hijos",
		() => {
			const ul = buscar(".anuncios");
			ul.append(ul.firstElementChild.cloneNode(false));
			return ul.lastElementChild;
		}
	),
	crearBotonCambio(
		"ul.append(...[...ul.children].reverse())",
		'const ul = document.querySelector(".anuncios");\n' +
		"ul.append(...[...ul.children].reverse());   // spread dos veces",
		() => {
			const ul = buscar(".anuncios");
			ul.append(...[...ul.children].reverse());
			return ul;
		}
	)
);


/* ----------------------------------------------------------------
   PESTAÑA «XSS»
   ---------------------------------------------------------------- */

const textoComentario = document.getElementById("texto-comentario");

// ✘ Publicar con innerHTML: el navegador interpreta lo que haya escrito
document.getElementById("btn-publicar-html").addEventListener("click", () => {
	const comentarios = buscar("#comentarios");
	comentarios.innerHTML += "<p>" + textoComentario.value + "</p>";
	marcarEncontrados([comentarios]);

	const codigo = 'comentarios.innerHTML += "<p>" + texto + "</p>";';
	mostrarMensaje(codigo, "Publicado. Comprobando si el comentario ha ejecutado código…");

	// Damos tiempo a que la imagen falle y salte el onerror
	setTimeout(() => {
		if (buscar("#tablon h2").textContent === "¡Hackeado!") {
			mostrarMensaje(codigo,
				'<b class="error">✘ El comentario ha ejecutado código.</b> ' +
				"Mira el título del tablón: lo ha cambiado el onerror de la imagen.");
		} else {
			mostrarMensaje(codigo,
				"Esta vista ha bloqueado el onerror, pero el HTML se ha interpretado: hay una imagen rota " +
				"en los comentarios. Abriendo el proyecto en local, el código se ejecuta y cambia el título.");
		}
	}, 400);
});

// ✔ Publicar con textContent: el texto se queda como texto
document.getElementById("btn-publicar-texto").addEventListener("click", () => {
	const p = document.createElement("p");
	p.textContent = textoComentario.value;
	buscar("#comentarios").append(p);
	marcarEncontrados([p]);

	mostrarMensaje(
		'const p = document.createElement("p");\np.textContent = texto;\ncomentarios.append(p);',
		"✔ El comentario se ve tal cual, como texto. No se ha creado ninguna imagen ni se ha ejecutado nada."
	);
});


/* ----------------------------------------------------------------
   REINICIAR Y PESTAÑAS
   ---------------------------------------------------------------- */

document.getElementById("btn-reiniciar-tablon").addEventListener("click", () => {
	documentoEjemplo.innerHTML = tablonOriginal;
	mostrarMensaje("", "Tablón como al principio.");
});

prepararPestanas();


/* ----------------------------------------------------------------
   ESTADO INICIAL
   ---------------------------------------------------------------- */

mostrar("anuncio.outerHTML", () => buscar('[data-cat="venta"]').outerHTML);
