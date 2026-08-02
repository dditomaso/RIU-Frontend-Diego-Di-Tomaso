export interface Heroe {
  id?: number;
  nombre: string;
  alias: string;
  poder: string;
  imagen: string;
  empresa: 'Marvel' | 'DC' | 'Otra';
}