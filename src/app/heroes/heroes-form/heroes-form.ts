import { Component, computed, effect, inject, input, signal } from '@angular/core';
import {  FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Router } from '@angular/router';
import { HeroesStore } from '../store/heroes.store';
import { UpperCaseDirective } from '../../core/directives/upper-case.directive';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Heroe } from '../models/heroe.model';
import { loadingInterceptor } from '../../core/interceptors/loading.interceptor';
import { MatProgressBarModule } from '@angular/material/progress-bar';

type Empresa = 'Marvel' | 'DC' | 'Otra';

@Component({
  selector: 'app-heroes-form',
  imports: [FormsModule, MatFormFieldModule, MatInputModule, MatButtonModule, ReactiveFormsModule, UpperCaseDirective, MatIconModule, MatProgressSpinnerModule, MatProgressBarModule],
  templateUrl: './heroes-form.html',
  styleUrl: './heroes-form.scss',
})
export class HeroesForm {

  private router = inject(Router);
  private store = inject(HeroesStore);
  private snackBar = inject(MatSnackBar);
  public loadingInterceptor = inject(loadingInterceptor);

  id = input<string | undefined>();

  esEdicion = computed(() => this.id() !== undefined && this.id() !== null && this.id() !== '');
  tituloFormulario = computed(() => this.esEdicion() ? 'Editar Héroe' : 'Agregar Héroe');

  formHeroe = new FormGroup({
    id: new FormControl<number | undefined>(undefined),
    nombre: new FormControl('', [Validators.required, Validators.maxLength(25)]),
    alias: new FormControl('', [Validators.required, Validators.maxLength(25)]),
    poder: new FormControl('', [Validators.required, Validators.maxLength(35)]),
    imagen: new FormControl(''),
    empresa: new FormControl<Empresa>('Otra', [Validators.required])
  });

  isLoading = signal(false);
  imagePreview: string | ArrayBuffer | null = null;

  constructor() {

    effect(() => {
      const heroeId = this.id();
      if (heroeId && heroeId !== '') {
        const heroe = this.store.obtenerHeroePorId(Number(heroeId));
        if (heroe) {
          this.formHeroe.patchValue({ ...heroe, id: heroe.id });
          this.imagePreview = heroe.imagen;
        } else {
          this.formHeroe.reset({ empresa: 'Otra' });
          this.imagePreview = null;
        }
      } else {
        this.formHeroe.reset({ empresa: 'Otra' });
        this.imagePreview = null;
      }
    });    

  }

  fileSelected(event: any): void {
    this.isLoading.set(true);
    const file = event.target.files[0];

    if (!file) {
      this.isLoading.set(false);
      return;
    }

    const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png'];

    if (!allowedTypes.includes(file.type)) {
      this.showError('Formato no permitido. Solo se aceptan imágenes JPG, JPEG o PNG.');
      event.target.value = '';
      this.isLoading.set(false);
      return;
    }

    const reader = new FileReader();

    reader.onload = () => {
      const imageData = typeof reader.result === 'string' ? reader.result : '';
      this.imagePreview = imageData;
      this.formHeroe.get('imagen')?.setValue(imageData);
      this.isLoading.set(false);
    };

    reader.onerror = () => {
      this.isLoading.set(false);
    };

    reader.readAsDataURL(file);
  }

  removeImage(fileInput: HTMLInputElement): void {
    console.log('fileInput: ', fileInput);
    this.imagePreview = null;
    this.formHeroe.get('imagen')?.setValue('');
    fileInput.value = '';
  }


  async guardarHeroe() {
    if (this.formHeroe.invalid) {
      this.formHeroe.markAllAsTouched();
      return;
    }

    this.loadingInterceptor.show();

    const imagenFinal = typeof this.imagePreview === 'string'
      ? this.imagePreview
      : this.formHeroe.get('imagen')?.value || 'assets/default-avatar.jpg';

    const heroeData: Heroe = {
      nombre: this.formHeroe.get('nombre')?.value || '',
      alias: this.formHeroe.get('alias')?.value || '',
      poder: this.formHeroe.get('poder')?.value || '',
      empresa: (this.formHeroe.get('empresa')?.value as Empresa) || 'Otra',
      imagen: imagenFinal
    };

    if (this.esEdicion()) {
      try {
        const id = Number(this.id());
        await this.store.actualizarHeroe(id, { ...heroeData, id });
        this.showHeroeOk(`Se editó correctamente el héroe ${heroeData.alias}.`);
      } catch (error) {
        this.loadingInterceptor.hide();
        this.showError(`Error al editar el héroe ${heroeData.alias}.`);
      } finally {
        this.loadingInterceptor.hide();
      }   
    } else {
      try {
        const id = this.store.obtenerTodosLosHeroes().length + 1;
        const nuevoHeroe: Heroe = { ...heroeData, id };
        await this.store.agregarHeroe(nuevoHeroe);
        this.showHeroeOk(`Se agregó correctamente el héroe ${heroeData.alias}.`);
      } catch (error) {
        this.loadingInterceptor.hide();
        this.showError(`Error al agregar el héroe ${heroeData.alias}.`);
      } finally {
        this.loadingInterceptor.hide();
      }
    }

    this.router.navigate(['/heroes']);
  }

  private showError(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 4000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['error-snackbar']
    });
  }  

  private showHeroeOk(message: string): void {
    this.snackBar.open(message, 'Cerrar', {
      duration: 4000,
      horizontalPosition: 'center',
      verticalPosition: 'bottom',
      panelClass: ['success-snackbar']
    });
  }

  public cancelar(): void {
    this.router.navigate(['/heroes']);
  }

}
