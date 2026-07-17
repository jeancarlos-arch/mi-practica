import { type Videojuego } from './types';
// Reemplaza esto en tu data.ts
export const JUEGOS_MOCK: Videojuego[] = [
  {
    id: 1,
    titulo: "Elden Ring",
    precio: 59.99,
    // Portada oficial de Elden Ring
    imagen: "https://nintenduo.com/wp-content/uploads/2025/08/Elden-Ring-Cover.webp",
    categoria: "RPG",
    plataformas: ["PC", "PS5", "Xbox"],
    destacado: true
  },
  {
    id: 2,
    titulo: "Cyberpunk 2077",
    precio: 29.99,
    // ¡La que ya tenías funciona genial!
    imagen: "https://cdn1.epicgames.com/offer/77f2b98e2cef40c8a7437518bf420e47/EGS_Cyberpunk2077_CDPROJEKTRED_S1_03_2560x1440-359e77d3cd0a40aebf3bbc130d14c5c7",
    categoria: "RPG",
    plataformas: ["PC", "PS5"],
    destacado: false
  },
  {
    id: 3,
    titulo: "FIFA 26",
    precio: 69.99,
    // Portada de FC 24/25, no hay oficial de FIFA 26 aún, pero esta sirve de placeholder real
    imagen: "https://media.es.wired.com/photos/6880fadda69582ec829f6bca/4:3/w_1440,h_1080,c_limit/ea-sports-fc-26-Cover.jpg",
    categoria: "Deportes",
    plataformas: ["PS5", "Xbox", "Switch"],
    destacado: true
  },
  {
    id: 4,
    titulo: "Zelda: Tears of the Kingdom",
    precio: 69.99,
    // Arte oficial de Zelda TotK
    imagen: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRg6GVanXin-O1eeLtOhTDfK31FungfuiSA7u4bd_EqAkCQpGsBhH3bL68&s=10",
    categoria: "Aventura",
    plataformas: ["Switch"],
    destacado: true
  }
];