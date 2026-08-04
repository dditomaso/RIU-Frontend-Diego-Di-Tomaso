import { Injectable, computed, signal } from '@angular/core';
import { Heroe } from '../models/heroe.model';

@Injectable({
  providedIn: 'root'
})
export class HeroesStore {

    private readonly localStorageKey = 'heroes-mock';

    private mockHeroes: Heroe[] = [
    { id: 1, nombre: 'Peter Parker', alias: 'Spiderman', poder: 'Sentido arácnido', imagen: 'assets/Spiderman.jpg', empresa: 'Marvel' },
    { id: 2, nombre: 'Clark Kent', alias: 'Superman', poder: 'Vuelo', imagen: 'assets/Superman.jpg', empresa: 'DC' },
    { id: 3, nombre: 'Bruce Wayne', alias: 'Batman', poder: 'Tecnología', imagen: 'assets/Batman.jpg', empresa: 'DC' },
    { id: 4, nombre: 'Diana Prince', alias: 'Wonder Woman', poder: 'Fuerza', imagen: 'assets/Wonder Woman.jpg', empresa: 'DC' },
    { id: 5, nombre: 'Tony Stark', alias: 'Iron Man', poder: 'Armadura', imagen: 'assets/Iron Man.jpg', empresa: 'Marvel' },
    { id: 6, nombre: 'Barry Allen', alias: 'Flash', poder: 'Velocidad', imagen: 'assets/Flash.jpg', empresa: 'DC' },
    { id: 7, nombre: 'Steve Rogers', alias: 'Capitán América', poder: 'Fuerza, agilidad, resistencia aumentada y escudo indestructible', imagen: 'assets/Capitán América.jpg', empresa: 'DC' },
    { id: 8, nombre: 'Thor Odinson', alias: 'Thor', poder: 'Control del trueno, longevidad, vuelo y superfuerza', imagen: 'assets/Thor.jpg', empresa: 'Otra' },
    { id: 9, nombre: 'Bruce Banner', alias: 'Hulk', poder: 'Fuerza física casi ilimitada y resistencia extrema', imagen: 'assets/Hulk.jpg', empresa: 'Otra' },
    { id: 10, nombre: 'Natasha Romanoff', alias: 'Black Widow', poder: 'Habilidades de combate cuerpo a cuerpo, espionaje y sigilo', imagen: 'assets/Black Widow.jpg', empresa: 'DC' },
    { id: 11, nombre: 'Wade Wilson', alias: 'Deadpool', poder: 'Regeneración acelerada y habilidades de combate', imagen: 'assets/Deadpool.jpg', empresa: 'Otra' },
    { id: 12, nombre: 'Stephen Strange', alias: 'Doctor Strange', poder: 'Magia y manipulación del tiempo', imagen: 'assets/Doctor Strange.jpg', empresa: 'Marvel' },
    { id: 13, nombre: 'Peter Quill', alias: 'Star-Lord', poder: 'Habilidades de combate y liderazgo', imagen: 'assets/Star-Lord.jpg', empresa: 'Otra' },
    { id: 14, nombre: 'Gamora', alias: 'Gamora', poder: 'Habilidades de combate y fuerza sobrehumana', imagen: 'assets/Gamora.jpg', empresa: 'Otra' },
    { id: 15, nombre: 'Rocket Raccoon', alias: 'Rocket Raccoon', poder: 'Habilidades de combate y uso de armas', imagen: 'assets/Rocket.jpg', empresa: 'Otra' },
    { id: 16, nombre: 'Groot', alias: 'Groot', poder: 'Regeneración y control de plantas', imagen: 'assets/Groot.jpg', empresa: 'Otra' },
    { id: 17, nombre: 'Wanda Maximoff', alias: 'Scarlet Witch', poder: 'Magia del caos y manipulación de la realidad', imagen: 'assets/Scarlet Witch.jpg', empresa: 'Marvel' },
    { id: 18, nombre: 'Vision', alias: 'Vision', poder: 'Intangibilidad, vuelo y proyección de energía', imagen: 'assets/Vision.jpg', empresa: 'Marvel' },
    { id: 19, nombre: 'Sam Wilson', alias: 'Falcon', poder: 'Vuelo y habilidades de combate', imagen: 'assets/Falcon.jpg', empresa: 'Marvel' },
    { id: 20, nombre: 'Bucky Barnes', alias: 'Winter Soldier', poder: 'Habilidades de combate y brazo cibernético', imagen: 'assets/Winter Soldier.jpg', empresa: 'Marvel' }

  ];

  private _heroes = signal<Heroe[]>(this.getStoredHeroes());
  private _filtroTexto = signal<string>('');
  private _paginaActual = signal<number>(0);
  private _itemsPorPagina = signal<number>(5);
  private _cargando = signal<boolean>(false);

  public filtroTexto = this._filtroTexto.asReadonly();
  public paginaActual = this._paginaActual.asReadonly();
  public itemsPorPagina = this._itemsPorPagina.asReadonly();
  public cargando = this._cargando.asReadonly();

  private heroesFiltradosSinPaginar = computed(() => {
    const busqueda = this._filtroTexto();
    if (!busqueda) return this._heroes();
    return this._heroes().filter(h => 
      (h.nombre.toLocaleLowerCase().includes(busqueda) || h.nombre.endsWith(busqueda)) ||
      (h.alias.toLocaleLowerCase().includes(busqueda) || h.alias.toLocaleLowerCase().endsWith(busqueda)) ||
      (h.id?.toString() === busqueda)
    );
  });

  public totalFiltrados = computed(() => this.heroesFiltradosSinPaginar().length);

  public heroesPaginados = computed(() => {
    const inicio = this._paginaActual() * this._itemsPorPagina();
    const fin = inicio + this._itemsPorPagina();
    return this.heroesFiltradosSinPaginar().slice(inicio, fin);
  });

  public cambiarPagina(pageIndex: number, pageSize: number): void {
    this._paginaActual.set(pageIndex);
    this._itemsPorPagina.set(pageSize);
  } 

  public actualizarFiltro(texto: string): void {
    this._filtroTexto.set(texto);
    this._paginaActual.set(0);
  }

  public obtenerHeroePorId(id: number): Heroe | undefined {
    return this._heroes().find(hero => hero.id === id);
  }

  public obtenerTodosLosHeroes(): Heroe[] {
    return this._heroes();
  }

  public async agregarHeroe(heroe: Heroe): Promise<void> {
    this.mockHeroes = [...this.getStoredHeroes(), heroe];
    this.persistirtHeroes(this.mockHeroes);
    this._heroes.set(this.mockHeroes);
    this._filtroTexto.set('');
    this._paginaActual.set(0);

    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  public async eliminarHeroe(id: number): Promise<void> {
    const heroesActualizados = this.getStoredHeroes().filter(h => h.id !== id);
    this.mockHeroes = heroesActualizados;
    this.persistirtHeroes(this.mockHeroes);
    this._heroes.set(this.mockHeroes);
    this._filtroTexto.set('');
    this._paginaActual.set(0);

    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  public async actualizarHeroe(id: number, heroe: Heroe): Promise<void> {
    this.mockHeroes = this.getStoredHeroes().map(h =>
      h.id === id ? { ...h, ...heroe, id } : h
    );
    this.persistirtHeroes(this.mockHeroes);
    this._heroes.set(this.mockHeroes);
    this._filtroTexto.set('');
    this._paginaActual.set(0);

    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  private getStoredHeroes(): Heroe[] {
    const stored = localStorage.getItem(this.localStorageKey);
    if (!stored) {
      return this.mockHeroes;
    }

    try {
      return JSON.parse(stored) as Heroe[];
    } catch {
      return this.mockHeroes;
    }
  }

  private persistirtHeroes(heroes: Heroe[]): void {
    localStorage.setItem(this.localStorageKey, JSON.stringify(heroes));
  }

}  