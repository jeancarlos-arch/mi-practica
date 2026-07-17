export interface Videojuego {
  id: number;
  titulo: string;
  precio: number;
  imagen: string;
  categoria: 'Acción' | 'RPG' | 'Deportes' | 'Aventura';
  plataformas: string[];
  destacado: boolean;
}