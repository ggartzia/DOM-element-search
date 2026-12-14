/* ================================================================
   DATOS DE LOS EJERCICIOS · CREAR Y MODIFICAR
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
		subtitulo: "Leer, escribir y crear",
		ejercicios: [
			{
				enunciado: "Cambia el título del tablón por «Tablón de 2º DAW» usando <code>textContent</code>.",
				solucion: `
					document.querySelector("#tablon h2").textContent = "Tablón de 2º DAW";
				`
			},
			{
				enunciado: "Muestra por consola el <code>innerHTML</code> y el <code>outerHTML</code> del primer anuncio. ¿Qué diferencia hay?",
				solucion: `
					const primero = document.querySelector(".anuncio");
					console.log(primero.innerHTML);
					console.log(primero.outerHTML);
				`,
				explicacion: "outerHTML incluye la propia etiqueta <li> con sus atributos; innerHTML solo lo de dentro. Los dos conservan los saltos de línea y tabuladores del HTML original."
			},
			{
				enunciado: "Compara el <code>textContent</code> y el <code>innerText</code> del párrafo del anuncio «Vendo portátil». ¿Por qué no coinciden?",
				solucion: `
					const p = document.querySelector('[data-cat="venta"] p');
					console.log(p.textContent);   // "16 GB de RAM, poco uso. Precio: 300 €."
					console.log(p.innerText);     // "16 GB de RAM, poco uso."
				`,
				explicacion: "innerText respeta el CSS: el precio está en un span con display: none y no aparece. Por eso también es más lento: el navegador tiene que calcular el diseño."
			},
			{
				enunciado: "Asigna <code>\"&lt;em&gt;Importante&lt;/em&gt;\"</code> al primer <code>&lt;h3&gt;</code>: primero con <code>textContent</code> y después con <code>innerHTML</code>. Explica qué ves en cada caso.",
				solucion: `
					const h3 = document.querySelector(".anuncio h3");
					h3.textContent = "<em>Importante</em>";   // se ven las etiquetas, tal cual
					h3.innerHTML = "<em>Importante</em>";     // se ve «Importante» en cursiva
				`
			},
			{
				enunciado: "Crea con <code>createElement</code> un párrafo con la clase <code>pie</code> y el texto «Última actualización: hoy», y añádelo al final del tablón.",
				solucion: `
					const pie = document.createElement("p");
					pie.className = "pie";
					pie.textContent = "Última actualización: hoy";
					document.getElementById("tablon").append(pie);
				`
			}
		]
	},

	/* ------------------------------------------------------------
	   APLICACIÓN
	   ------------------------------------------------------------ */
	{
		nombre: "Aplicación",
		subtitulo: "Insertar, clonar y eliminar",
		ejercicios: [
			{
				enunciado: "Elimina el anuncio «Cambio de horario» buscándolo por el texto de su título (no por su categoría).",
				solucion: `
					const anuncio = [...document.querySelectorAll(".anuncio")]
						.find(li => li.querySelector("h3").textContent === "Cambio de horario");
					anuncio?.remove();
				`,
				explicacion: "El ?. evita el error si el anuncio ya no existe."
			},
			{
				enunciado: "Con <code>insertAdjacentHTML</code>, inserta <code>&lt;p&gt;¡Nuevo!&lt;/p&gt;</code> en las cuatro posiciones alrededor del segundo anuncio (recarga entre una y otra). Dibuja en el cuaderno dónde queda cada uno.",
				solucion: `
					const segundo = document.querySelectorAll(".anuncio")[1];
					segundo.insertAdjacentHTML("beforebegin", "<p>¡Nuevo!</p>");   // hermano anterior
					segundo.insertAdjacentHTML("afterbegin",  "<p>¡Nuevo!</p>");   // primer hijo
					segundo.insertAdjacentHTML("beforeend",   "<p>¡Nuevo!</p>");   // último hijo
					segundo.insertAdjacentHTML("afterend",    "<p>¡Nuevo!</p>");   // hermano siguiente
				`
			},
			{
				enunciado: "Clona el primer anuncio con <code>cloneNode(true)</code>, cambia el título del clon y colócalo justo después del original con <code>after()</code>. Prueba después con <code>cloneNode(false)</code>: ¿qué pasa?",
				solucion: `
					const original = document.querySelector(".anuncio");
					const copia = original.cloneNode(true);
					copia.querySelector("h3").textContent = "Charla de ciberseguridad (2ª sesión)";
					original.after(copia);

					original.after(original.cloneNode(false));   // un <li> vacío
				`,
				explicacion: "cloneNode(false) copia el <li> con sus atributos (class y data-cat) pero sin hijos. Ojo: si el original tuviera id, el clon lo repetiría y habría que cambiarlo."
			},
			{
				enunciado: "Vacía el <code>tbody</code> de la tabla de exámenes con <code>replaceChildren()</code>. Después, con una sola llamada a <code>replaceChildren</code>, ponle dos filas nuevas creadas con <code>createElement</code>.",
				solucion: `
					const tbody = document.querySelector(".examenes tbody");
					tbody.replaceChildren();   // vacío

					function crearFila(modulo, fecha) {
						const fila = document.createElement("tr");
						const celdaModulo = document.createElement("td");
						const celdaFecha = document.createElement("td");
						celdaModulo.textContent = modulo;
						celdaFecha.textContent = fecha;
						fila.append(celdaModulo, celdaFecha);
						return fila;
					}

					tbody.replaceChildren(crearFila("Frameworks", "20/12"), crearFila("Entornos", "22/12"));
				`
			},
			{
				enunciado: "Añade el texto « (vendido)» al final del párrafo de cada anuncio de venta, usando <code>append</code> (sin <code>innerHTML</code>).",
				solucion: `
					document.querySelectorAll('[data-cat="venta"] p').forEach(p => {
						p.append(" (vendido)");
					});
				`,
				explicacion: "append acepta texto directamente: no hace falta crear un nodo de texto."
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
				enunciado: "Escribe <code>crearAnuncio({ titulo, texto, categoria })</code>, que devuelva un <code>&lt;li&gt;</code> completo sin usar <code>innerHTML</code>. Úsala para añadir dos anuncios al principio de la lista en una sola llamada.",
				solucion: `
					function crearAnuncio({ titulo, texto, categoria }) {
						const li = document.createElement("li");
						li.className = "anuncio";
						li.setAttribute("data-cat", categoria);

						const h3 = document.createElement("h3");
						h3.textContent = titulo;

						const p = document.createElement("p");
						p.textContent = texto;

						li.append(h3, p);
						return li;
					}

					document.querySelector(".anuncios").prepend(
						crearAnuncio({ titulo: "Torneo de ajedrez", texto: "Recreo del viernes.", categoria: "evento" }),
						crearAnuncio({ titulo: "Busco compañero de piso", texto: "Cerca del centro.", categoria: "aviso" })
					);
				`
			},
			{
				enunciado: "Reescribe este código antiguo con los métodos modernos:<pre>const ul = document.querySelector(\".anuncios\");\nconst li = document.createElement(\"li\");\nli.appendChild(document.createTextNode(\"Hola\"));\nul.insertBefore(li, ul.firstChild);\nul.removeChild(ul.lastElementChild);</pre>",
				solucion: `
					const ul = document.querySelector(".anuncios");
					const li = document.createElement("li");
					li.append("Hola");
					ul.prepend(li);
					ul.lastElementChild.remove();
				`,
				explicacion: "append acepta texto, prepend no necesita un nodo de referencia y remove() se llama sobre el propio nodo, sin pasar por el padre."
			},
			{
				enunciado: "El formulario «comentario» trae un texto peligroso. Léelo y publícalo en <code>#comentarios</code> primero con <code>innerHTML</code> y después de forma segura. Explica qué ha pasado.",
				solucion: `
					const texto = document.forms.comentario.texto.value;
					const comentarios = document.getElementById("comentarios");

					// ✘ inseguro: salta el alert
					comentarios.innerHTML += \`<p>\${texto}</p>\`;

					// ✔ seguro: se ve el texto tal cual
					const p = document.createElement("p");
					p.textContent = texto;
					comentarios.append(p);
				`,
				explicacion: "Con innerHTML el navegador crea la imagen, falla al cargarla y ejecuta el onerror. Con textContent el texto nunca se interpreta como HTML."
			},
			{
				enunciado: "Ordena los anuncios alfabéticamente por título sin crear ningún nodo nuevo. ¿Por qué no se duplican?",
				solucion: `
					const ul = document.querySelector(".anuncios");
					const ordenados = [...ul.children].sort((a, b) =>
						a.querySelector("h3").textContent.localeCompare(b.querySelector("h3").textContent)
					);
					ul.append(...ordenados);
				`,
				explicacion: "Un nodo solo puede estar en un sitio: append de un nodo que ya está en la página lo mueve. Spread dos veces: para convertir children en array y para pasar el array como argumentos."
			},
			{
				enunciado: "Escribe <code>numerar(ul)</code>, que ponga delante de cada título un <code>&lt;span class=\"num\"&gt;</code> con su número («1. », «2. »…). Si se llama otra vez (por ejemplo, después de borrar un anuncio), debe renumerar sin duplicar los números.",
				solucion: `
					function numerar(ul) {
						[...ul.children].forEach((li, i) => {
							li.querySelector(".num")?.remove();   // quita el número anterior, si lo hay

							const num = document.createElement("span");
							num.className = "num";
							num.textContent = (i + 1) + ". ";
							li.querySelector("h3").prepend(num);
						});
					}

					const ul = document.querySelector(".anuncios");
					numerar(ul);
					ul.children[1].remove();
					numerar(ul);
				`
			}
		]
	}
];
