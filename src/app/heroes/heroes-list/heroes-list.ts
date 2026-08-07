import { Component, inject, effect } from '@angular/core';
import { HeroesStore } from '../store/heroes.store';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../confirm-dialog';
import { MatSnackBar } from '@angular/material/snack-bar';
import { loadingService } from '../../core/services/loading.service';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged, map } from 'rxjs';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop'; 

@Component({
  selector: 'app-heroes-list',
  standalone: true,
  imports: [MatTableModule, MatPaginatorModule, MatInputModule, MatButtonModule, MatProgressBarModule, ReactiveFormsModule],
  templateUrl: './heroes-list.html',
  styleUrl: './heroes-list.scss',
})
export class HeroesList {

  public store = inject(HeroesStore);
  public router = inject(Router);
  public dialogo = inject(MatDialog);
  public snackBar = inject(MatSnackBar);
  public loadingService = inject(loadingService);

  displayedColumns: string[] = ['id', 'nombre', 'alias', 'poder', 'empresa', 'imagen', 'acciones'];

  filtrar = new FormControl('', { nonNullable: true });

  constructor() {

    this.filtrar.valueChanges.pipe(
      takeUntilDestroyed(),
      map(value => value),
      debounceTime(300),
      distinctUntilChanged(),
    ).subscribe(busqueda => {
      this.store.actualizarFiltro(busqueda);
    });

    effect(() => {
      const filtroDelStore = this.store.filtroTexto();
      if (this.filtrar.value !== filtroDelStore) {
        this.filtrar.setValue(filtroDelStore, { emitEvent: false });
      }
    });

  }

  onImageError(event: Event) {
    const img = event.target as HTMLImageElement;

    if (!img.dataset['fallbackApplied']) {
      img.dataset['fallbackApplied'] = 'true';
      img.src = 'assets/default-avatar.jpg';
    }
  }

  cambiarPagina(event: any) {
    this.store.cambiarPagina(event.pageIndex, event.pageSize);
  }

  eliminar(id: number, alias: string) {
    const dialogRef = this.dialogo.open(ConfirmDialogComponent, {
      data: {
        title: 'Confirmar',
        message: `¿Estás seguro de que deseas eliminar a "${alias}"?`
      }
    });

    dialogRef.afterClosed().subscribe(async (confirmado: boolean | undefined) => {
      if (!confirmado) { return; }

      this.loadingService.show();

      try {
        await this.store.eliminarHeroe(id);
        this.snackBar.open(`Héroe "${alias}" eliminado correctamente.`, 'Cerrar', {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['success-snackbar']
        });
      } catch (error) {
        this.snackBar.open(`Error al eliminar a "${alias}".`, 'Cerrar', {
          duration: 4000,
          horizontalPosition: 'center',
          verticalPosition: 'bottom',
          panelClass: ['error-snackbar']
        });
      } finally {
        this.loadingService.hide();
      }

    });
  }

  editar(id: number) {
    this.router.navigate(['/heroes/editar', id]);
  }

  agregar() {
    this.router.navigate(['/heroes/nuevo']);
  }

}

