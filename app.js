// Dibuja la web a partir de LIBROS (libros.js). No hace falta tocar este archivo para añadir lecturas.
const ORDINALES = ['Primera', 'Segunda', 'Tercera', 'Cuarta', 'Quinta', 'Sexta', 'Séptima', 'Octava', 'Novena', 'Décima'];
const ROMANOS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X'];

const unicos = lista => [...new Set(lista)];
const buscar = selector => document.querySelector(selector);
const ordinal = ronda => ORDINALES[ronda - 1] ?? `${ronda}.ª`;
const nombreRonda = ronda => `${ordinal(ronda)} ronda`;
const contarObras = n => (n === 1 ? '1 obra o texto' : `${n} obras o textos`);

const rondas = unicos(LIBROS.map(libro => libro.ronda)).sort((a, b) => a - b);
const autores = unicos(LIBROS.flatMap(libro => libro.autores)).sort((a, b) => a.localeCompare(b, 'es'));
const miembros = unicos(LIBROS.map(libro => libro.miembro));

function crear(etiqueta, clase, texto) {
  const nodo = document.createElement(etiqueta);
  if (clase) nodo.className = clase;
  if (texto !== undefined) nodo.textContent = texto;
  return nodo;
}

function crearPortada(libro) {
  const imagen = crear('img');
  imagen.alt = `Portada de ${libro.titulo}`;
  imagen.loading = 'lazy';
  imagen.decoding = 'async';
  imagen.src = libro.portada;
  return imagen;
}

// Los libros sin imagen muestran una portada tipográfica.
function crearPortadaProvisional(libro) {
  const portada = crear('div', 'cover-text');
  portada.setAttribute('aria-hidden', 'true');
  portada.append(crear('span', '', libro.titulo), crear('small', '', libro.autores.join(' y ')));
  return portada;
}

function crearFicha(libro) {
  const ficha = crear('article', 'book');
  const marco = crear('div', 'cover-space');
  const portada = libro.portada ? crearPortada(libro) : crearPortadaProvisional(libro);
  marco.append(portada);

  const datos = crear('p', 'meta');
  datos.append(crear('span', '', `Propuesto por ${libro.miembro}`), crear('span', '', nombreRonda(libro.ronda)));
  ficha.append(marco, crear('h4', '', libro.titulo), crear('p', 'author', libro.autores.join(' y ')), datos);
  return ficha;
}

function crearRonda(ronda) {
  const libros = LIBROS.filter(libro => libro.ronda === ronda);
  const seccion = crear('section', 'round');
  seccion.dataset.round = ronda;
  seccion.setAttribute('aria-labelledby', `round-${ronda}`);

  const cabecera = crear('div', 'round-heading');
  const titulo = crear('h3', '', nombreRonda(ronda));
  titulo.id = `round-${ronda}`;
  cabecera.append(crear('span', 'numeral', ROMANOS[ronda - 1] ?? ronda), titulo, crear('span', '', contarObras(libros.length)));

  const cuadricula = crear('div', 'book-grid');
  cuadricula.append(...libros.map(crearFicha));
  seccion.append(cabecera, cuadricula);
  return seccion;
}

function crearAutor(autor) {
  const entrada = crear('div', 'author-entry');
  const obras = LIBROS.filter(libro => libro.autores.includes(autor)).map(libro => libro.titulo);
  entrada.append(crear('h3', '', autor), crear('p', '', obras.join(' · ')));
  return entrada;
}

function crearMiembro(miembro) {
  const entrada = crear('div', 'member');
  const lista = crear('ul');
  lista.append(...LIBROS.filter(libro => libro.miembro === miembro).map(libro => crear('li', '', libro.titulo)));
  entrada.append(crear('h3', '', miembro), lista);
  return entrada;
}

function crearFiltro(valor, texto, descripcion) {
  const boton = crear('button', '', texto);
  boton.type = 'button';
  boton.setAttribute('aria-label', descripcion);
  boton.setAttribute('aria-pressed', String(valor === 'all'));
  boton.addEventListener('click', () => {
    document.querySelectorAll('.filters button').forEach(b => b.setAttribute('aria-pressed', String(b === boton)));
    document.querySelectorAll('.round').forEach(seccion => {
      seccion.hidden = valor !== 'all' && seccion.dataset.round !== String(valor);
    });
    buscar('#filter-status').textContent =
      valor === 'all' ? 'Se muestran todas las rondas' : `Se muestra la ${nombreRonda(valor).toLowerCase()}`;
  });
  return boton;
}

buscar('.filters').append(
  crearFiltro('all', 'Todas', 'Todas las rondas'),
  ...rondas.map(ronda => crearFiltro(ronda, ordinal(ronda), nombreRonda(ronda)))
);
buscar('#rounds').append(...rondas.map(crearRonda));
buscar('#author-list').append(...autores.map(crearAutor));
buscar('#member-list').append(...miembros.map(crearMiembro));
buscar('#total-turnos').textContent = unicos(LIBROS.map(libro => libro.turno)).length;
buscar('#total-obras').textContent = LIBROS.length;
buscar('#total-miembros').textContent = miembros.length;
