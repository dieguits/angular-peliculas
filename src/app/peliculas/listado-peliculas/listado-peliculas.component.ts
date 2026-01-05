import { Component, input, Input } from '@angular/core';
import { GenericListComponent } from '../../share/components/generic-list/generic-list.component';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { Pelicula } from '../models/peliculas';

@Component({
  selector: 'app-listado-peliculas',
  imports: [GenericListComponent, MatButtonModule, MatIconModule],
  templateUrl: './listado-peliculas.component.html',
  styleUrl: './listado-peliculas.component.scss',
})
export class ListadoPeliculasComponent {
  // @Input({ required: true })
  // peliculas!: Pelicula[];

  peliculas = input.required<Pelicula[]>();
}
