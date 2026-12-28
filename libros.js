// Catálogo del club, en orden de lectura.
// Para añadir un libro: copia un bloque al final, cambia los datos y sube la portada a assets/.
// Varias obras elegidas a la vez comparten el mismo número de turno.
// Autores, miembros, filtros y totales se calculan solos.
const LIBROS = [
  {
    titulo: 'Una historia ridícula',
    autores: ['Luis Landero'],
    miembro: 'Toni',
    ronda: 1,
    turno: 1,
    portada: 'assets/cover-01.jpg'
  },
  {
    titulo: 'Flores para Algernon',
    autores: ['Daniel Keyes'],
    miembro: 'Mateo',
    ronda: 1,
    turno: 2,
    portada: 'assets/cover-02.jpg'
  },
  {
    titulo: 'La juventud atracada',
    autores: ['José Ignacio Conde-Ruiz', 'Carlotta Conde Gasca'],
    miembro: 'Fernando',
    ronda: 1,
    turno: 3,
    portada: 'assets/cover-03.jpg'
  },
  {
    titulo: 'El segador',
    autores: ['Terry Pratchett'],
    miembro: 'Alex',
    ronda: 1,
    turno: 4,
    portada: 'assets/cover-04.jpg'
  },
  {
    titulo: 'En el camino',
    autores: ['Jack Kerouac'],
    miembro: 'Carba',
    ronda: 1,
    turno: 5,
    portada: 'assets/cover-05.jpg'
  },
  {
    titulo: 'El príncipe destronado',
    autores: ['Miguel Delibes'],
    miembro: 'Alberto',
    ronda: 1,
    turno: 6,
    portada: 'assets/cover-06.jpg'
  },
  {
    titulo: 'La nieta del señor Linh',
    autores: ['Philippe Claudel'],
    miembro: 'Simón',
    ronda: 1,
    turno: 7,
    portada: 'assets/cover-07.jpg'
  },
  {
    titulo: 'Los mares del sur',
    autores: ['Manuel Vázquez Montalbán'],
    miembro: 'David',
    ronda: 1,
    turno: 8,
    portada: 'assets/cover-08.jpg'
  },
  {
    titulo: 'Sab',
    autores: ['Gertrudis Gómez de Avellaneda'],
    miembro: 'Toni',
    ronda: 2,
    turno: 9,
    portada: 'assets/cover-09.jpg'
  },
  {
    titulo: 'El terremoto en Chile',
    autores: ['Heinrich von Kleist'],
    miembro: 'Mateo',
    ronda: 2,
    turno: 10,
    portada: 'assets/cover-10.jpg'
  },
  {
    titulo: 'Informe para una academia',
    autores: ['Franz Kafka'],
    miembro: 'Mateo',
    ronda: 2,
    turno: 10,
    portada: 'assets/cover-11.jpg'
  },
  {
    titulo: '¿Cuánta tierra necesita un hombre?',
    autores: ['Lev Tolstói'],
    miembro: 'Mateo',
    ronda: 2,
    turno: 10,
    portada: 'assets/cover-12.jpg'
  },
  {
    titulo: 'Cadáver exquisito',
    autores: ['Agustina Bazterrica'],
    miembro: 'Fernando',
    ronda: 2,
    turno: 11,
    portada: 'assets/cover-13.jpg'
  },
  {
    titulo: 'El señor de las moscas',
    autores: ['William Golding'],
    miembro: 'Alex',
    ronda: 2,
    turno: 12,
    portada: 'assets/cover-14.jpg'
  },
  {
    titulo: 'Gente normal',
    autores: ['Sally Rooney'],
    miembro: 'Carba',
    ronda: 2,
    turno: 13,
    portada: 'assets/cover-15.jpg'
  },
  {
    titulo: 'Atrapa al pez dorado',
    autores: ['David Lynch'],
    miembro: 'Alberto',
    ronda: 2,
    turno: 14,
    portada: 'assets/cover-16.jpg'
  },
  {
    titulo: 'Cartas a un joven poeta',
    autores: ['Rainer Maria Rilke'],
    miembro: 'Alberto',
    ronda: 2,
    turno: 14,
    portada: 'assets/cover-17.jpg'
  },
  {
    titulo: 'Fahrenheit 451',
    autores: ['Ray Bradbury'],
    miembro: 'Carlos',
    ronda: 2,
    turno: 15,
    portada: 'assets/cover-18.jpg'
  },
  {
    titulo: 'Ubik',
    autores: ['Philip K. Dick'],
    miembro: 'David',
    ronda: 2,
    turno: 16,
    portada: 'assets/cover-19.jpg'
  },
  {
    titulo: 'A sangre y fuego',
    autores: ['Manuel Chaves Nogales'],
    miembro: 'Toni',
    ronda: 3,
    turno: 17,
    portada: 'assets/cover-20.jpg'
  },
  {
    titulo: 'Cándido',
    autores: ['Voltaire'],
    miembro: 'Mateo',
    ronda: 3,
    turno: 18,
    portada: 'assets/cover-21.jpg'
  },
  {
    titulo: 'Mil cosas',
    autores: ['Juan Tallón'],
    miembro: 'Fernando',
    ronda: 3,
    turno: 19,
    portada: 'assets/cover-22.jpg'
  },
  {
    titulo: 'El viejo y el mar',
    autores: ['Ernest Hemingway'],
    miembro: 'Alex',
    ronda: 3,
    turno: 20,
    portada: 'assets/cover-23.jpg'
  },
  {
    titulo: 'El espejo del cerebro',
    autores: ['Nazareth Castellanos'],
    miembro: 'Carba',
    ronda: 3,
    turno: 21,
    portada: 'assets/cover-24.jpg'
  },
  {
    titulo: 'Crash',
    autores: ['J. G. Ballard'],
    miembro: 'Alberto',
    ronda: 3,
    turno: 22,
    portada: 'assets/cover-25.jpg'
  }
];
