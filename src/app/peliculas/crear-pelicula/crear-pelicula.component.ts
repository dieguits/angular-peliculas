import { Component } from '@angular/core';
import { PeliculaCreation } from '../models/peliculas';
import { PeliculaFormComponent } from '../pelicula-form/pelicula-form.component';
import { SelectorMultiple } from '../../share/models/multipleSelector.model';
import { ActorAutocomplete } from '../../actors/models/actor';

@Component({
  selector: 'app-crear-pelicula',
  imports: [PeliculaFormComponent],
  templateUrl: './crear-pelicula.component.html',
  styleUrl: './crear-pelicula.component.scss',
})
export class CrearPeliculaComponent {
  selectedGenders: SelectorMultiple[] = [];
  notSelectedGenders: SelectorMultiple[] = [
    {
      key: 1,
      value: 'Drama',
    },
    {
      key: 2,
      value: 'Action',
    },
    {
      key: 3,
      value: 'Romantic',
    },
    {
      key: 4,
      value: 'Comedy',
    },
  ];

  selectedCines: SelectorMultiple[] = [];
  notSelectedCines: SelectorMultiple[] = [
    {
      key: 1,
      value: 'Cacique Mall',
    },
    {
      key: 2,
      value: 'Mega Mall',
    },
    {
      key: 3,
      value: 'Caracoli',
    },
    {
      key: 4,
      value: 'Canaveral',
    },
  ];

  actorsMovieSelected: ActorAutocomplete[] = [];

  saveChanges(movie: PeliculaCreation) {
    console.log('Creating the movie:::: ', movie);
  }
}
