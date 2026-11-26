// Datos de los juegos de PixelVault.
// Los usa producto.html para mostrar la ficha del juego elegido (?id=...).
const JUEGOS = {
  "chronos-odyssey": {
    titulo: "Chronos Odyssey", genero: "Acción RPG", plataformas: "PC / Steam",
    precio: 29.99, precioAntes: 59.99, etiqueta: "-50% Descuento", edad: "PEGI 16",
    estudio: "Hourglass Studio", lanzamiento: "12/03/2026", jugadores: "1-4 (online)", idiomas: "Español, inglés, francés",
    resumen: "Acción RPG multijugador con combates tácticos en tiempo real y mundos masivos.",
    descripcion: "Viaja entre épocas para reparar el reloj que sostiene el universo. Combina habilidades de cuatro clases, forma equipo con tus amigos y explora más de 40 horas de historia principal con mazmorras, jefes y misiones secundarias.",
    puntos: ["Combates en tiempo real con pausa táctica", "Cooperativo online hasta 4 jugadores", "Más de 40 horas de historia", "Mundo abierto con 5 épocas distintas"],
    nota: 4.7, opiniones: 1284
  },
  "galaxy-tactics": {
    titulo: "Galaxy Tactics", genero: "Estrategia por turnos", plataformas: "PS5 / Xbox Series",
    precio: 34.99, precioAntes: 49.99, etiqueta: "-30% Preventa", edad: "PEGI 7",
    estudio: "Orbit Games", lanzamiento: "05/12/2026", jugadores: "1-2", idiomas: "Español, inglés",
    resumen: "Estrategia espacial por turnos para gestionar flotas y civilizaciones.",
    descripcion: "Construye tu imperio galáctico planeta a planeta. Diseña naves, firma alianzas y gana batallas por turnos donde cada decisión cuenta. Incluye modo campaña y partidas rápidas contra un amigo.",
    puntos: ["Más de 60 naves personalizables", "Campaña de 30 misiones", "Modo duelo local para 2 jugadores", "Reserva y recíbelo el día de salida"],
    nota: 4.5, opiniones: 312
  },
  "shadow-realm": {
    titulo: "Shadow Realm", genero: "Roguelike de plataformas", plataformas: "Nintendo Switch",
    precio: 19.99, precioAntes: null, etiqueta: "Novedad", edad: "PEGI 12",
    estudio: "Lantern Pixel", lanzamiento: "28/10/2026", jugadores: "1", idiomas: "Español, inglés, italiano",
    resumen: "Explora mazmorras oscuras en esta aventura roguelike de plataformas.",
    descripcion: "Cada partida es distinta: las mazmorras cambian, las armas también. Aprende de cada caída, desbloquea mejoras permanentes y llega hasta el corazón del reino de las sombras.",
    puntos: ["Mazmorras que cambian en cada partida", "Más de 120 objetos y armas", "Ideal para jugar en modo portátil", "Banda sonora original"],
    nota: 4.6, opiniones: 540
  },
  "cyber-legends-2077": {
    titulo: "Cyber Legends 2077", genero: "Acción en mundo abierto", plataformas: "PC / PS5 / Xbox Series",
    precio: 69.99, precioAntes: null, etiqueta: "Lanzamiento", edad: "PEGI 18",
    estudio: "Neon Forge", lanzamiento: "01/11/2026", jugadores: "1", idiomas: "Español (voces y textos), inglés",
    resumen: "Mundo futurista con exploración, tecnología y acción sin límites.",
    descripcion: "Recorre una ciudad gigante llena de neones, hackea sistemas y mejora a tu personaje con implantes. Tus decisiones cambian la historia y el final.",
    puntos: ["Ciudad abierta enorme", "Voces en español", "Varios finales según tus decisiones", "Modo foto incluido"],
    nota: 4.8, opiniones: 2310
  },
  "neon-drift": {
    titulo: "Neon Drift", genero: "Carreras arcade", plataformas: "PC / PS5",
    precio: 27.99, precioAntes: 39.99, etiqueta: "-30% Oferta", edad: "PEGI 3",
    estudio: "Turbo Lab", lanzamiento: "18/06/2026", jugadores: "1-4 (pantalla dividida)", idiomas: "Español, inglés",
    resumen: "Carreras arcade nocturnas con derrapes imposibles y música synthwave.",
    descripcion: "Pisa a fondo por circuitos de neón, encadena derrapes y llena tu turbo. Juega solo o con hasta tres amigos en pantalla dividida.",
    puntos: ["30 circuitos y 45 coches", "Pantalla dividida para 4", "Editor de pegatinas", "Música synthwave original"],
    nota: 4.3, opiniones: 689
  },
  "pixel-knights": {
    titulo: "Pixel Knights", genero: "Plataformas retro", plataformas: "Nintendo Switch / PC",
    precio: 14.99, precioAntes: null, etiqueta: "Retro", edad: "PEGI 7",
    estudio: "8Bit Castle", lanzamiento: "09/02/2026", jugadores: "1-2", idiomas: "Español, inglés",
    resumen: "Plataformas de 8 bits con caballeros, dragones y mucho salto.",
    descripcion: "Un homenaje a los clásicos de siempre. Salta, esquiva y rescata el reino en 8 mundos llenos de secretos. Con modo cooperativo para jugar en el mismo sofá.",
    puntos: ["8 mundos y 64 niveles", "Cooperativo local", "Estilo pixel art clásico", "Perfecto para todas las edades"],
    nota: 4.4, opiniones: 421
  },
  "frostbite-peak": {
    titulo: "Frostbite Peak", genero: "Supervivencia", plataformas: "PC / Xbox Series",
    precio: 29.99, precioAntes: null, etiqueta: "Más vendido", edad: "PEGI 12",
    estudio: "Polar Bear Games", lanzamiento: "22/01/2026", jugadores: "1-6 (online)", idiomas: "Español, inglés, alemán",
    resumen: "Sobrevive al frío extremo y llega a la cima de la montaña.",
    descripcion: "Recoge recursos, construye refugios y cuida de tu equipo mientras escaláis una montaña helada. Cada noche es más fría que la anterior.",
    puntos: ["Clima dinámico", "Cooperativo online hasta 6", "Construcción de refugios", "Modo historia y modo libre"],
    nota: 4.2, opiniones: 978
  },
  "mystic-garden": {
    titulo: "Mystic Garden", genero: "Simulación relajante", plataformas: "Nintendo Switch",
    precio: 19.99, precioAntes: 24.99, etiqueta: "-20% Oferta", edad: "PEGI 3",
    estudio: "Petal Works", lanzamiento: "14/04/2026", jugadores: "1", idiomas: "Español, inglés, japonés",
    resumen: "Cultiva un jardín mágico y conoce a los habitantes del bosque.",
    descripcion: "Planta semillas mágicas, decora tu casa y haz amigos en un pueblo tranquilo. Sin prisas ni enemigos: solo tú y tu jardín.",
    puntos: ["Más de 200 plantas mágicas", "Estaciones del año", "Decoración libre de la casa", "Sin anuncios ni compras extra"],
    nota: 4.9, opiniones: 1530
  },
  "iron-arena": {
    titulo: "Iron Arena", genero: "Lucha", plataformas: "PS5 / Xbox Series",
    precio: 44.99, precioAntes: null, etiqueta: "Competitivo", edad: "PEGI 16",
    estudio: "Steel Fist", lanzamiento: "30/08/2026", jugadores: "1-2 (local y online)", idiomas: "Español, inglés",
    resumen: "Lucha uno contra uno con 24 personajes y torneos online.",
    descripcion: "Elige entre 24 luchadores, aprende sus combos y sube en la clasificación online. Incluye modo tutorial para principiantes.",
    puntos: ["24 luchadores", "Torneos online semanales", "Tutorial paso a paso", "Juego cruzado PS5 y Xbox"],
    nota: 4.5, opiniones: 803
  }
};
