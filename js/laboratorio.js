/* ================================================================
   LABORATORIO
   Genera los botones de cada pestaña y gestiona la selección de
   elementos, la demo de colecciones vivas y las pestañas.
   Necesita: js/utilidades.js
   ================================================================ */


/* ----------------------------------------------------------------
   PESTAÑA «BUSCAR»
   Cada entrada: [código que se enseña, función que lo ejecuta]
   ---------------------------------------------------------------- */

const busquedas = [
	['document.getElementById("tablon")',
		() => document.getElementById("tablon")],

	['document.getElementById("noExiste")',
		() => document.getElementById("noExiste")],

	['document.getElementsByTagName("h3")',
		() => document.getElementsByTagName("h3")],

	['document.getElementsByName("categoria")',
		() => document.getElementsByName("categoria")],

	['document.querySelector(".anuncio")',
		() => document.querySelector(".anuncio")],

	['document.querySelectorAll(".anuncio")',
		() => document.querySelectorAll(".anuncio")],

	['document.querySelectorAll(\'[data-cat="venta"]\')',
		() => document.querySelectorAll('[data-cat="venta"]')],

	['document.querySelectorAll(".anuncio:not(.urgente) h3")',
		() => document.querySelectorAll(".anuncio:not(.urgente) h3")],

	['[...document.getElementsByTagName("h3")].map(h => h.textContent)',
		() => [...document.getElementsByTagName("h3")].map(h => h.textContent)]
];

const panelBuscar = document.getElementById("panel-buscar");

busquedas.forEach(([codigo, busqueda]) => {
	panelBuscar.append(crearBoton(codigo, busqueda));
});


/* ---------- Selector CSS escrito por el usuario ---------- */

const cajaSelector = document.createElement("div");
cajaSelector.className = "selector-propio";
cajaSelector.innerHTML = `
	<input id="selector-texto" value="#tablon td:first-child" aria-label="Selector CSS propio" spellcheck="false">
	<button class="boton boton-oscuro" id="selector-boton">querySelectorAll</button>
`;
panelBuscar.append(cajaSelector);

const selectorTexto = document.getElementById("selector-texto");
const selectorBoton = document.getElementById("selector-boton");

function buscarSelectorPropio() {
	const selector = selectorTexto.value;
	const tablon = document.getElementById("tablon");

	mostrar(
		"tablon.querySelectorAll(" + JSON.stringify(selector) + ")",
		() => tablon.querySelectorAll(selector)
	);
}

selectorBoton.addEventListener("click", buscarSelectorPropio);

selectorTexto.addEventListener("keydown", evento => {
	if (evento.key === "Enter") {
		buscarSelectorPropio();
	}
});


/* ----------------------------------------------------------------
   PESTAÑA «NAVEGAR»
   Se hace clic en un elemento del tablón y se prueba cada propiedad.
   ---------------------------------------------------------------- */

let seleccionado = documentoEjemplo.querySelector('[data-cat="venta"]');
const infoSeleccion = document.getElementById("info-seleccion");
const panelNavegar = document.getElementById("panel-navegar");

function seleccionar(elemento) {
	documentoEjemplo.querySelectorAll(".seleccionado").forEach(anterior => {
		anterior.classList.remove("seleccionado");
	});

	seleccionado = elemento;
	seleccionado.classList.add("seleccionado");
	infoSeleccion.textContent = etiquetaDe(seleccionado);
}

function avisarSeleccion() {
	mostrarMensaje(
		"// elemento = " + etiquetaDe(seleccionado),
		"Elige una propiedad para moverte desde aquí."
	);
}

// Cada entrada: [propiedad, función que la lee desde el elemento]
const navegaciones = [
	["parentElement",          el => el.parentElement],
	['closest("li")',          el => el.closest("li")],
	['closest("table")',       el => el.closest("table")],
	["children",               el => el.children],
	["firstElementChild",      el => el.firstElementChild],
	["lastElementChild",       el => el.lastElementChild],
	["childElementCount",      el => el.childElementCount],
	["hasChildNodes()",        el => el.hasChildNodes()],
	["previousElementSibling", el => el.previousElementSibling],
	["nextElementSibling",     el => el.nextElementSibling],
	["childNodes",             el => el.childNodes],
	["nextSibling",            el => el.nextSibling]
];

navegaciones.forEach(([propiedad, leer]) => {
	const boton = document.createElement("button");
	boton.className = "boton";
	boton.textContent = "elemento." + propiedad;

	boton.addEventListener("click", () => {
		mostrar(
			"elemento." + propiedad + "   // elemento = " + etiquetaDe(seleccionado),
			() => leer(seleccionado)
		);
	});

	panelNavegar.append(boton);
});

// Clic en el tablón: cambia el elemento seleccionado
documentoEjemplo.addEventListener("click", evento => {
	if (evento.target === documentoEjemplo) {
		return;
	}

	seleccionar(evento.target);

	if (!panelNavegar.hidden) {
		avisarSeleccion();
	}
});

// El formulario de ejemplo no debe enviarse
documentoEjemplo.querySelector("form").addEventListener("submit", evento => {
	evento.preventDefault();
});


/* ----------------------------------------------------------------
   PESTAÑA «VIVA / ESTÁTICA»
   ---------------------------------------------------------------- */

const listaAnuncios = documentoEjemplo.querySelector(".anuncios");
let coleccionViva = null;
let coleccionEstatica = null;

// 1. Guardar las dos colecciones
document.getElementById("btn-guardar").addEventListener("click", () => {
	coleccionViva = listaAnuncios.getElementsByTagName("li");
	coleccionEstatica = listaAnuncios.querySelectorAll("li");

	mostrarMensaje(
		'const vivas = ul.getElementsByTagName("li");\nconst fijas = ul.querySelectorAll("li");',
		"→ vivas.length = <b>" + coleccionViva.length + "</b> · " +
		"fijas.length = <b>" + coleccionEstatica.length + "</b>"
	);
});

// 2. Añadir un anuncio nuevo al tablón
document.getElementById("btn-anadir").addEventListener("click", () => {
	const nuevo = document.createElement("li");
	nuevo.className = "anuncio nuevo";
	nuevo.dataset.cat = "aviso";
	nuevo.innerHTML = "<h3>Anuncio nuevo</h3><p>Añadido desde JavaScript.</p>";

	listaAnuncios.append(nuevo);
	mostrar("ul.append(nuevoLi)", () => nuevo);
});

// 3. Comparar cuántos elementos tiene cada colección
document.getElementById("btn-comparar").addEventListener("click", () => {
	if (coleccionViva === null) {
		mostrarMensaje("", "Primero pulsa «1 · Guardar colecciones».");
		return;
	}

	mostrarMensaje(
		"vivas.length; fijas.length;",
		"→ vivas: <b>" + coleccionViva.length + "</b> (" + coleccionViva.constructor.name +
		", se ha actualizado sola)<br>" +
		"→ fijas: <b>" + coleccionEstatica.length + "</b> (" + coleccionEstatica.constructor.name +
		", sigue siendo la foto de antes)"
	);
});

// Dejar el tablón como al principio
document.getElementById("btn-reiniciar").addEventListener("click", () => {
	listaAnuncios.querySelectorAll(".nuevo").forEach(anuncio => anuncio.remove());
	coleccionViva = null;
	coleccionEstatica = null;
	mostrarMensaje("", "Tablón como al principio.");
});


/* ----------------------------------------------------------------
   PESTAÑA «ATAJOS»
   ---------------------------------------------------------------- */

const atajos = [
	["document.title",                       () => document.title],
	["document.documentElement",             () => document.documentElement],
	["document.head",                        () => document.head],
	["document.body",                        () => document.body],
	["document.forms",                       () => document.forms],
	["document.forms.filtro",                () => document.forms.filtro],
	["document.forms.filtro.busqueda.value", () => document.forms.filtro.busqueda.value],
	["document.links.length",                () => document.links.length],
	["document.images",                      () => document.images],
	["document.scripts.length",              () => document.scripts.length]
];

const panelAtajos = document.getElementById("panel-atajos");

atajos.forEach(([codigo, busqueda]) => {
	panelAtajos.append(crearBoton(codigo, busqueda));
});


/* ----------------------------------------------------------------
   PESTAÑAS
   ---------------------------------------------------------------- */

const pestanas = document.querySelectorAll(".pestanas button");

pestanas.forEach(pestana => {
	pestana.addEventListener("click", () => {
		pestanas.forEach(otra => {
			const activa = otra === pestana;
			otra.setAttribute("aria-selected", activa);
			document.getElementById(otra.dataset.panel).hidden = !activa;
		});

		if (pestana.dataset.panel === "panel-navegar") {
			avisarSeleccion();
		}
	});
});


/* ----------------------------------------------------------------
   ESTADO INICIAL
   ---------------------------------------------------------------- */

seleccionar(seleccionado);
mostrar('document.querySelectorAll(".anuncio")', () => document.querySelectorAll(".anuncio"));
