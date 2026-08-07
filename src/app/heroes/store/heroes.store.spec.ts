import { TestBed } from '@angular/core/testing';
import { HeroesStore } from './heroes.store';
import { Heroe } from '../models/heroe.model';

describe('HeroesStore', () => {
  let store: HeroesStore;

  beforeEach(() => {
    localStorage.clear();

    TestBed.configureTestingModule({
      providers: [HeroesStore],
    });

    store = TestBed.inject(HeroesStore);
  });

  afterEach(() => {
    localStorage.clear();
  });

  it('should create the store', () => {
    expect(store).toBeTruthy();
  });

  it('should return the default mock heroes at startup', () => {
    expect(store.obtenerTodosLosHeroes().length).toBeGreaterThan(0);
    expect(store.obtenerHeroePorId(1)?.alias).toBe('Spiderman');
  });

  it('should add a hero and persist it in localStorage', async () => {
    const nuevoHeroe: Heroe = {
      id: 999,
      nombre: 'Test Hero',
      alias: 'Tester',
      poder: 'Pruebas',
      imagen: 'assets/test.jpg',
      empresa: 'Otra',
    };

    await store.agregarHeroe(nuevoHeroe);

    const heroes = store.obtenerTodosLosHeroes();
    expect(heroes.some(hero => hero.id === 999)).toBeTruthy();
    expect(JSON.parse(localStorage.getItem('heroes-mock') ?? '[]').length).toBe(21);
  });

  it('should delete a hero and reset filter and page', async () => {
    store.actualizarFiltro('spider');
    expect(store.filtroTexto()).toBe('spider');

    await store.eliminarHeroe(1);

    expect(store.obtenerHeroePorId(1)).toBeUndefined();
    expect(store.filtroTexto()).toBe('');
    expect(store.paginaActual()).toBe(0);
  });

  it('should update an existing hero', async () => {
    const heroeActualizado: Heroe = {
      id: 1,
      nombre: 'Peter Parker Actualizado',
      alias: 'Spiderman',
      poder: 'Sentido arácnido',
      imagen: 'assets/Spiderman.jpg',
      empresa: 'Marvel',
    };

    await store.actualizarHeroe(1, heroeActualizado);

    expect(store.obtenerHeroePorId(1)?.nombre).toBe('Peter Parker Actualizado');
  });

  it('should paginate the filtered heroes', () => {
    store.actualizarFiltro('man');
    const paginados = store.heroesPaginados();

    expect(paginados.length).toBeLessThanOrEqual(5);
    expect(store.totalFiltrados()).toBeGreaterThan(0);
  });

  it('should get hero by id', () => {
    const heroe = store.obtenerHeroePorId(1);
    expect(heroe).toBeTruthy();
    expect(heroe?.id).toBe(1);
  });

  it('should return undefined for not existing hero id', () => {
    const heroe = store.obtenerHeroePorId(9999);
    expect(heroe).toBeUndefined();
  });

  it('should return all heroes', () => {
    const heroes = store.obtenerTodosLosHeroes();
    expect(heroes.length).toBeGreaterThan(0);
  });

  it('It should return Spider-Man by filtering by ID 1', () => {
    store.actualizarFiltro('1');
    const heroesFiltrados = store.heroesPaginados();
    expect(heroesFiltrados.length).toBe(1);
    expect(heroesFiltrados[0].alias).toBe('Spiderman');
  });

  it('It should return Spider-Man by filtering by name peter parker', () => {
    store.actualizarFiltro('peter parker');
    const heroesFiltrados = store.heroesPaginados();
    expect(heroesFiltrados.length).toBe(1);
    expect(heroesFiltrados[0].alias).toBe('Spiderman');
  });


});
