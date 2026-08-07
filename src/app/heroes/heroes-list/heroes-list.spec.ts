import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeroesList } from './heroes-list';

describe('HeroesList', () => {
  let component: HeroesList;
  let fixture: ComponentFixture<HeroesList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroesList],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroesList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should inject store', () => {
    expect(component.store).toBeTruthy();
  });

  it('should inject router', () => {
    expect(component.router).toBeTruthy();
  });

  it('should inject dialogo', () => {
    expect(component.dialogo).toBeTruthy();
  });

  it('should inject snackBar', () => {
    expect(component.snackBar).toBeTruthy();
  });

  it('should inject loadingService', () => {
    expect(component.loadingService).toBeTruthy();
  });

  it('should have displayedColumns defined', () => {
    expect(component.displayedColumns).toEqual(['id', 'nombre', 'alias', 'poder', 'empresa', 'imagen', 'acciones']);
  });


  it('should update store filter when filtrar value changes', async () => {
    const spy = vi.spyOn(component.store, 'actualizarFiltro');
    component.filtrar.setValue('spider');
    await new Promise(resolve => setTimeout(resolve, 300));
    expect(spy).toHaveBeenCalledWith('spider');
  });

  it('should change page when cambiarPagina is called', () => {
    const spy = vi.spyOn(component.store, 'cambiarPagina');
    const event = { pageIndex: 1, pageSize: 10 };
    component.cambiarPagina(event);
    expect(spy).toHaveBeenCalledWith(1, 10);
  });

  it('should handle image error and set fallback image', () => {
    const event = { target: { src: 'invalid.jpg', dataset: {} } } as unknown as Event;
    component.onImageError(event);
    const img = event.target as HTMLImageElement;
    expect(img.src).toContain('assets/default-avatar.jpg');
    expect(img.dataset['fallbackApplied']).toBe('true');
  });

  it('should route id 1 when editar is called', () => {
    const spy = vi.spyOn(component.router, 'navigate');
    component.editar(1);
    expect(spy).toHaveBeenCalledWith(['/heroes/editar', 1]);
  });

  it('should route to /heroes/nuevo when agregar is called', () => {
    const spy = vi.spyOn(component.router, 'navigate');
    component.agregar();
    expect(spy).toHaveBeenCalledWith(['/heroes/nuevo']);
  });
});
