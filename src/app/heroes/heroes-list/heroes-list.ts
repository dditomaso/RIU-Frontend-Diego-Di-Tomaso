import { Component, inject } from '@angular/core';
import { HeroesStore } from '../store/heroes.store';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatTableModule } from '@angular/material/table';
import { Router } from '@angular/router';

@Component({
  selector: 'app-heroes-list',
  imports: [MatTableModule, MatPaginatorModule, MatInputModule, MatButtonModule],
  templateUrl: './heroes-list.html',
  styleUrl: './heroes-list.scss',
})
export class HeroesList {

public store = inject(HeroesStore);
public router = inject(Router);

displayedColumns: string[] = ['id', 'nombre', 'alias', 'poder', 'empresa', 'imagen', 'acciones'];

ngOnInit() {
  console.log('HeroesList component initialized', this.store.heroesPaginados());
}

onImageError(event: Event) {
  const img = event.target as HTMLImageElement;

  if (!img.dataset['fallbackApplied']) {
    img.dataset['fallbackApplied'] = 'true';
    img.src = 'assets/default-avatar.jpg';
  }
}

filtrar(event: Event) {
  const input = event.target as HTMLInputElement;
  this.store.actualizarFiltro(input.value.toLocaleLowerCase().trim());
}

cambiarPagina(event: any) {
  this.store.cambiarPagina(event.pageIndex, event.pageSize);  
}

eliminar(id: number, alias: string) {
  console.log(`Eliminar héroe con ID: ${id} y alias: ${alias}`);
}

editar(id: number, alias: string) {
  console.log(`Editar héroe con ID: ${id} y alias: ${alias}`);
  this.router.navigate(['/heroes/editar', id]);
}

agregar() {
  console.log('Agregar nuevo héroe');
  this.router.navigate(['/heroes/nuevo']);
}  

}
