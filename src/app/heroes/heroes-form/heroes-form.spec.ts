import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { vi } from 'vitest';
import { HeroesStore } from '../store/heroes.store';
import { loadingInterceptor } from '../../core/interceptors/loading.interceptor';
import { HeroesForm } from './heroes-form';
import { Heroe } from '../models/heroe.model';

describe('HeroesForm', () => {
  let component: HeroesForm;
  let fixture: ComponentFixture<HeroesForm>;
  

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeroesForm],
      providers: [
        HeroesStore,
        {
          provide: Router,
          useValue: {
            navigate: vi.fn().mockResolvedValue(true),
          },
        },
        {
          provide: MatSnackBar,
          useValue: {
            open: () => undefined,
          },
        },
        {
          provide: loadingInterceptor,
          useValue: {
            show: () => undefined,
            hide: () => undefined,
            isLoading: () => false,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(HeroesForm);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('id', undefined);
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should inject loadingInterceptor', () => {
    expect(component.loadingInterceptor).toBeTruthy();
  });

  it('should have the correct title for adding a hero', () => {
    fixture.componentRef.setInput('id', undefined);
    fixture.detectChanges();

    expect(component.tituloFormulario()).toBe('Agregar Héroe');
  });

  it('should have the correct title for editing a hero', () => {
    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();

    expect(component.tituloFormulario()).toBe('Editar Héroe');
  });

  it('should initialize the form with default values', () => {
    fixture.componentRef.setInput('id', undefined);
    expect(component.formHeroe.value).toEqual({
      id: null,
      nombre: null,
      alias: null,
      poder: null,
      empresa: 'Otra',
      imagen: null
    });
  });

  it('should initialize the form whit values for get heroes by id', () => {
    fixture.componentRef.setInput('id', 1);
    fixture.detectChanges();
    expect(component.formHeroe.value).toEqual({ 
      id: 1, 
      nombre: 'Peter Parker', 
      alias: 'Spiderman', 
      poder: 'Sentido arácnido', 
      imagen: 'assets/Spiderman.jpg', 
      empresa: 'Marvel' 
    });
  });

  it('should reset imagePreview', () =>{
     fixture.componentRef.setInput('id', undefined);
    expect(component.imagePreview).toBe(null);
  });

  it('should reset imagePreview when heroe not exist', () =>{
    const storeSpy = vi.spyOn(TestBed.inject(HeroesStore), 'obtenerHeroePorId');
     fixture.componentRef.setInput('id', 999);
     fixture.detectChanges();
    expect(component.imagePreview).toBe(null);
  });

  it('should save heroe', async () => {
    const storeSpy = vi.spyOn(TestBed.inject(HeroesStore), 'agregarHeroe');
    const navigateSpy = vi.spyOn(TestBed.inject(Router), 'navigate');

    component.formHeroe.patchValue({
      nombre: 'Nuevo Heroe',
      alias: 'NewHero',
      poder: 'Super fuerza',
      empresa: 'Marvel',
      imagen: 'assets/default-avatar.jpg',
    });

    await component.guardarHeroe();

    expect(storeSpy).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/heroes']);

    const heroSaved = storeSpy.mock.calls[0][0] as Heroe;
    expect(heroSaved.nombre).toBe('Nuevo Heroe');
    expect(heroSaved.alias).toBe('NewHero');
    expect(heroSaved.empresa).toBe('Marvel');
  });

  it('should edit heroe', async () => {
    const storeSpy = vi.spyOn(TestBed.inject(HeroesStore), 'actualizarHeroe');
    const navigateSpy = vi.spyOn(TestBed.inject(Router), 'navigate');

    fixture.componentRef.setInput('id', '1');
    fixture.detectChanges();

    component.formHeroe.patchValue({
      id: 1,
      nombre: 'Peter Parker Actualizado',
      alias: 'Spiderman',
      poder: 'Sentido arácnido',
      imagen: 'assets/Spiderman.jpg',
      empresa: 'Marvel',
    });

    await component.guardarHeroe();

    expect(storeSpy).toHaveBeenCalled();
    expect(navigateSpy).toHaveBeenCalledWith(['/heroes']);

    const [id, heroSaved] = storeSpy.mock.calls[0] as [number, Heroe];
    console.log('heroSaved: ', heroSaved);
    expect(id).toBe(1);
    expect(heroSaved.nombre).toBe('Peter Parker Actualizado');
    expect(heroSaved.alias).toBe('Spiderman');
    expect(heroSaved.empresa).toBe('Marvel');
  });

  it('should cancel form redirect list', () => {
    const spy = vi.spyOn(TestBed.inject(Router), 'navigate');
    component.cancelar();
    expect(spy).toHaveBeenCalledWith(['/heroes']);
  });

  it('should remove image', () => {
    const fileInput = document.createElement('input');
          fileInput.type = 'file';
          fileInput.accept = 'image/*';
    component.removeImage(fileInput);
    fixture.detectChanges();
    expect(component.imagePreview).toBe(null);
    
  });

  it('should fileSelected isLoading true', () => {
    const file = new File(['spider-image'], 'spiderman.jpg', { type: 'image/jpeg' });
    const event = {
      target: {
        files: [file],
        value: '',
      },
    } as unknown as Event;

    component.fileSelected(event);
    fixture.detectChanges();

    expect(component.isLoading()).toBe(true);
  });

  it('should isLoading false when not exist file', () => {
    const event = {
      target: {
        files: [],
        value: '',
      },
    } as unknown as Event;

    component.fileSelected(event);
    fixture.detectChanges();

    expect(component.isLoading()).toBe(false);
  });

  it('should show error snack and reset input when file type is not allowed', () => {
    const snackBarSpy = vi.spyOn(TestBed.inject(MatSnackBar), 'open');
    const file = new File(['spider-image'], 'spiderman.jpg', { type: 'xml' });
    const target = {
      files: [file],
      value: '',
    } as unknown as HTMLInputElement;
    const event = { target } as unknown as Event;

    component.fileSelected(event);
    fixture.detectChanges();

    expect(snackBarSpy).toHaveBeenCalledWith(
      'Formato no permitido. Solo se aceptan imágenes JPG, JPEG o PNG.',
      'Cerrar',
      expect.objectContaining({
        duration: 4000,
        horizontalPosition: 'center',
        verticalPosition: 'bottom',
        panelClass: ['error-snackbar']
      })
    );
    expect(component.isLoading()).toBe(false);
    expect(target.value).toBe('');
  });
  
  
});
