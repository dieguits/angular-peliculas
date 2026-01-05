import { Component, input, numberAttribute } from '@angular/core';
import { Pelicula, PeliculaCreation } from '../models/peliculas';
import { PeliculaFormComponent } from '../pelicula-form/pelicula-form.component';
import { SelectorMultiple } from '../../share/models/multipleSelector.model';
import { ActorAutocomplete } from '../../actors/models/actor';

@Component({
  selector: 'app-edit-pelicula',
  imports: [PeliculaFormComponent],
  templateUrl: './edit-pelicula.component.html',
  styleUrl: './edit-pelicula.component.scss',
})
export class EditPeliculaComponent {
  public id = input<number, unknown>(0, { transform: numberAttribute });

  selectedGenders: SelectorMultiple[] = [
    {
      key: 2,
      value: 'Action',
    },
  ];
  notSelectedGenders: SelectorMultiple[] = [
    {
      key: 1,
      value: 'Drama',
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

  selectedCines: SelectorMultiple[] = [
    {
      key: 4,
      value: 'Canaveral',
    },
  ];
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
  ];

  actorsMovieSelected: ActorAutocomplete[] = [
    {
      id: 1,
      name: 'Tom Holland',
      character: 'Spider Man',
      picture:
        'https://imgs.search.brave.com/KTXoHI5uPs-KnpfNwPT4JNI4UTKyH-aY87IVV4wWGGE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi8zLzNjL1Rv/bV9Ib2xsYW5kX2J5/X0dhZ2VfU2tpZG1v/cmUuanBnLzUxMnB4/LVRvbV9Ib2xsYW5k/X2J5X0dhZ2VfU2tp/ZG1vcmUuanBn',
    },
  ];

  movie: Pelicula = {
    id: 23,
    title: 'Spider Man',
    trailer: 'ABC',
    releaseDate: new Date('2021-09-01'),
    poster:
      'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?20240514232832',
    genderIds: [1, 4],
    cinesIds: [2, 3],
    onComing: true,
    inTheaters: false,
  };

  saveChanges(movie: PeliculaCreation) {
    console.log('Editing movie:::: ', movie);
  }
}
