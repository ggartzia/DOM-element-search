/* ================================================================
   DATOS DE LOS EJERCICIOS
   Para añadir o cambiar un ejercicio solo hay que tocar este fichero.

   Cada nivel tiene:
     nombre, subtitulo y una lista de ejercicios.
   Cada ejercicio tiene:
     enunciado   (admite HTML, por ejemplo <code>)
     solucion    (texto plano; se sangra con tabuladores y se limpia solo)
     explicacion (opcional)
   ================================================================ */

const niveles = [

	/* ------------------------------------------------------------
	   BÁSICO
	   ------------------------------------------------------------ */
	{
		nombre: "Básico",
		subtitulo: "Localizar y leer",
		ejercicios: [
			{
				enunciado: "Obtén el tablón por su id y muestra por consola cuántos hijos tiene.",
				solucion: `
					const tablon = document.getElementById("tablon");
					console.log(tablon.childElementCount);   // 4: h2, ul, form, table
				`
			},
			{
				enunciado: "Muestra por consola el texto de todos los <code>&lt;h3&gt;</code> usando <code>getElementsByTagName</code> y un <code>for…of</code>.",
				solucion: `
					for (const h of document.getElementsByTagName("h3")) {
						console.log(h.textContent);
					}
				`
			},
			{
				enunciado: "Con <code>getElementsByName</code>, obtén el <code>select</code> de categorías y muestra cuántas opciones tiene. ¿Qué tipo de colección te devuelve?",
				solucion: `
					const [select] = document.getElementsByName("categoria");   // o [0]
					console.log(select.options.length);   // 4
					console.log(document.getElementsByName("categoria").constructor.name);   // NodeList
				`,
				explicacion: "Devuelve una colección aunque solo haya un elemento: hay que sacar el primero."
			},
			{
				enunciado: "Busca un elemento con un id que no exista y muestra el resultado. Después intenta leer su <code>textContent</code>. Escribe la versión segura.",
				solucion: `
					const x = document.getElementById("noExiste");
					console.log(x);                // null
					// x.textContent  → TypeError: Cannot read properties of null
					if (x) console.log(x.textContent);
					console.log(x?.textContent);   // undefined, sin error
				`
			},
			{
				enunciado: "Compara <code>children.length</code> y <code>childNodes.length</code> de la lista de anuncios. Explica la diferencia.",
				solucion: `
					const ul = document.querySelector(".anuncios");
					console.log(ul.children.length);     // 4
					console.log(ul.childNodes.length);   // 9
				`,
				explicacion: "childNodes cuenta también los nodos de texto con los saltos de línea entre cada <li>."
			}
		]
	},

	/* ------------------------------------------------------------
	   APLICACIÓN
	   ------------------------------------------------------------ */
	{
		nombre: "Aplicación",
		subtitulo: "Selectores y navegación",
		ejercicios: [
			{
				enunciado: "Con un selector de atributo, obtén todos los anuncios de la categoría «venta» y márcalos.",
				solucion: `
					const ventas = document.querySelectorAll('.anuncio[data-cat="venta"]');
					marcar(ventas);   // 2 anuncios
				`
			},
			{
				enunciado: "Obtén los títulos de los anuncios y construye con <code>map</code> un array con los textos en mayúsculas. Hazlo de dos formas: con spread y con <code>Array.from</code>.",
				solucion: `
					const titulos = document.querySelectorAll(".anuncio h3");
					const a = [...titulos].map(h => h.textContent.toUpperCase());
					const b = Array.from(titulos, h => h.textContent.toUpperCase());
				`
			},
			{
				enunciado: "Encuentra el título «Vendo portátil», sube hasta su <code>&lt;li&gt;</code> con <code>closest</code> y muestra su categoría.",
				solucion: `
					const h = [...document.querySelectorAll(".anuncio h3")]
						.find(h => h.textContent.includes("portátil"));
					const li = h.closest("li");
					console.log(li.getAttribute("data-cat"));   // "venta"
				`
			},
			{
				enunciado: "Partiendo del primer anuncio, recorre todos sus hermanos con <code>nextElementSibling</code> en un <code>while</code> y muestra cada título.",
				solucion: `
					let a = document.querySelector(".anuncio");
					while (a) {
						console.log(a.querySelector("h3").textContent);
						a = a.nextElementSibling;
					}
				`,
				explicacion: "El bucle termina porque el último hermano devuelve null."
			},
			{
				enunciado: "Desde la primera celda de la tabla de exámenes, obtén la tabla con <code>closest</code> y cuenta cuántas filas tiene el <code>tbody</code>.",
				solucion: `
					const td = document.querySelector(".examenes td");
					const tabla = td.closest("table");
					console.log(tabla.querySelectorAll("tbody tr").length);   // 2
				`
			}
		]
	},

	/* ------------------------------------------------------------
	   RETO
	   ------------------------------------------------------------ */
	{
		nombre: "Reto",
		subtitulo: "Para pensar",
		ejercicios: [
			{
				enunciado: "Guarda las <code>li</code> de la lista con <code>getElementsByTagName</code> y con <code>querySelectorAll</code>. Añade un anuncio con la línea que se da y vuelve a mostrar los dos <code>length</code>. Explica qué pasa.",
				solucion: `
					const ul = document.querySelector(".anuncios");
					const vivas = ul.getElementsByTagName("li");
					const fijas = ul.querySelectorAll("li");

					ul.insertAdjacentHTML("beforeend",
						'<li class="anuncio" data-cat="aviso"><h3>Nuevo</h3><p>…</p></li>');

					console.log(vivas.length, fijas.length);   // 5 4
				`,
				explicacion: "La HTMLCollection es viva y ve el cambio; la NodeList de querySelectorAll es una foto."
			},
			{
				enunciado: "Escribe <code>buscarAnuncios(categoria)</code>, que devuelva un array con los títulos de esa categoría (o un array vacío si no hay ninguno).",
				solucion: `
					function buscarAnuncios(categoria) {
						const selector = \`.anuncio[data-cat="\${categoria}"] h3\`;
						return [...document.querySelectorAll(selector)].map(h => h.textContent);
					}

					buscarAnuncios("venta");   // ["Vendo portátil", "Libros de 1º"]
					buscarAnuncios("otra");    // []
				`
			},
			{
				enunciado: "Solo con atajos de <code>document</code>: muestra el título de la página, cuántos enlaces hay y el valor del campo de búsqueda del formulario «filtro».",
				solucion: `
					console.log(document.title);
					console.log(document.links.length);
					console.log(document.forms.filtro.busqueda.value);   // "portátil"
				`
			},
			{
				enunciado: "Este código funciona pero es ineficiente. Explica por qué y reescríbelo:<br><code>for (let i = 0; i &lt; document.querySelectorAll(\"h3\").length; i++) console.log(document.querySelectorAll(\"h3\")[i].textContent);</code>",
				solucion: `
					const titulos = document.querySelectorAll("h3");
					for (const h of titulos) {
						console.log(h.textContent);
					}
				`,
				explicacion: "El original recorre el DOM dos veces en cada vuelta. Hay que guardar la búsqueda en una variable."
			},
			{
				enunciado: "Escribe <code>siguiente(li)</code>, que devuelva el anuncio siguiente y, si es el último, vuelva al primero (navegación circular).",
				solucion: `
					function siguiente(li) {
						return li.nextElementSibling ?? li.parentElement.firstElementChild;
					}

					const ultimo = document.querySelector(".anuncio:last-child");
					marcar(siguiente(ultimo));   // el primero
				`
			}
		]
	}
];
