import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatSelectModule } from '@angular/material/select';
import { ListadoPeliculasComponent } from '../listado-peliculas/listado-peliculas.component';
import { PeliculasFilter } from '../models/peliculas-filter';
import { Location } from '@angular/common';
import { ActivatedRoute, Params } from '@angular/router';
import { Pelicula } from '../models/peliculas';

@Component({
  selector: 'app-peliculas-filter',
  imports: [
    MatButtonModule,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatSelectModule,
    MatCheckboxModule,
    ListadoPeliculasComponent,
  ],
  templateUrl: './peliculas-filter.component.html',
  styleUrl: './peliculas-filter.component.scss',
})
export class PeliculasFilterComponent implements OnInit {
  private fb = inject(FormBuilder);
  private location = inject(Location);
  private activatedRoute = inject(ActivatedRoute);

  form = this.fb.group({
    title: '',
    genderId: 0,
    onComing: false,
    inTheaters: false,
  });

  genders = [
    {
      id: 1,
      name: 'Comedi',
    },
    {
      id: 2,
      name: 'Action',
    },
    {
      id: 3,
      name: 'Romantic',
    },
  ];

  originalMovies: Pelicula[] = [
    {
      id: 12,
      title: 'Inside Out 2',
      releaseDate: new Date(),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?20240514232832',
      genderIds: [1, 2, 3],
      cinesIds: [1, 3],
      onComing: true,
      inTheaters: false,
    },
    {
      id: 1,
      title: 'Moana 2',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/7/73/Moana_2_poster.jpg',
      genderIds: [1, 3],
      cinesIds: [1, 3],
      onComing: false,
      inTheaters: true,
    },
    {
      id: 2,
      title: 'Bad Boys: Ride or Die',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/8/8b/Bad_Boys_Ride_or_Die_%282024%29_poster.jpg',
      genderIds: [1],
      cinesIds: [1, 3],
      onComing: true,
      inTheaters: false,
    },
    {
      id: 3,
      title: 'Deadpool & Wolverine',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Deadpool_%26_Wolverine_poster.jpg/220px-Deadpool_%26_Wolverine_poster.jpg',
      genderIds: [1, 2],
      cinesIds: [1, 3],
      onComing: false,
      inTheaters: true,
    },
    {
      id: 4,
      title: 'Oppenheimer',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/Oppenheimer_%28film%29.jpg/220px-Oppenheimer_%28film%29.jpg',
      genderIds: [1, 4],
      cinesIds: [1, 3],
      onComing: false,
      inTheaters: true,
    },
    {
      id: 5,
      title: 'The Flash',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/The_Flash_%28film%29_poster.jpg/220px-The_Flash_%28film%29_poster.jpg',
      genderIds: [1, 2],
      cinesIds: [1, 3],
      onComing: true,
      inTheaters: false,
    },
    {
      id: 6,
      title: 'Inside Out 2',
      releaseDate: new Date(),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?20240514232832',
      genderIds: [1, 3],
      cinesIds: [1, 3],
      onComing: false,
      inTheaters: true,
    },
    {
      id: 7,
      title: 'Moana 2',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/7/73/Moana_2_poster.jpg',
      genderIds: [2, 3],
      cinesIds: [1, 3],
      onComing: true,
      inTheaters: false,
    },
    {
      id: 8,
      title: 'Bad Boys: Ride or Die',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/8/8b/Bad_Boys_Ride_or_Die_%282024%29_poster.jpg',
      genderIds: [2, 3],
      cinesIds: [1, 3],
      onComing: false,
      inTheaters: true,
    },
    {
      id: 9,
      title: 'Deadpool & Wolverine',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Deadpool_%26_Wolverine_poster.jpg/220px-Deadpool_%26_Wolverine_poster.jpg',
      genderIds: [3],
      cinesIds: [1, 3],
      onComing: false,
      inTheaters: true,
    },
    {
      id: 11,
      title: 'Oppenheimer',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/Oppenheimer_%28film%29.jpg/220px-Oppenheimer_%28film%29.jpg',
      genderIds: [2],
      cinesIds: [1, 3],
      onComing: true,
      inTheaters: false,
    },
    {
      id: 10,
      title: 'The Flash',
      releaseDate: new Date('2016-05-03'),
      trailer: '',
      poster:
        'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/The_Flash_%28film%29_poster.jpg/220px-The_Flash_%28film%29_poster.jpg',
      genderIds: [3],
      cinesIds: [1, 3],
      onComing: false,
      inTheaters: true,
    },
  ];

  movies = this.originalMovies;

  ngOnInit(): void {
    this.readUrlValues();
    this.searchMovies(this.form.value as PeliculasFilter);
    this.form.valueChanges.subscribe((value) => {
      this.movies = this.originalMovies;
      this.searchMovies(value as PeliculasFilter);
      this.urlSearchString(value as PeliculasFilter);
    });
  }

  readUrlValues() {
    this.activatedRoute.queryParams.subscribe((params: Params) => {
      const objecto: any = {};

      if (params['title']) {
        objecto.title = params['title'];
      }

      if (params['genderId']) {
        objecto.genderId = Number(params['genderId']);
      }

      if (params['onComing']) {
        objecto.onComing = params['onComing'];
      }

      if (params['inTheaters']) {
        objecto.inTheaters = params['inTheaters'];
      }

      this.form.patchValue(objecto);
    });
  }

  searchMovies(values: PeliculasFilter): void {
    if (values.title) {
      this.movies = this.movies.filter((movie) =>
        movie.title.toLocaleLowerCase()
      );
    }

    if (values.genderId !== 0) {
      this.movies = this.movies.filter(
        (movie) => movie.genderIds?.indexOf(values.genderId) !== -1
      );
    }

    if (values.inTheaters) {
      this.movies = this.movies.filter((movie) => movie.inTheaters);
    }

    if (values.onComing) {
      this.movies = this.movies.filter((movie) => movie.onComing);
    }
  }

  clearForm() {
    this.form.patchValue({
      title: '',
      genderId: 0,
      onComing: false,
      inTheaters: false,
    });
  }

  urlSearchString(values: PeliculasFilter) {
    let queryString = [];

    if (values.title) {
      queryString.push(`title=${encodeURIComponent(values.title)}`);
    }

    if (values.genderId !== 0) {
      queryString.push(`genderId=${values.genderId}`);
    }

    if (values.onComing) {
      queryString.push(`onComing=${values.onComing}`);
    }

    if (values.inTheaters) {
      queryString.push(`inTheaters=${values.inTheaters}`);
    }

    this.location.replaceState('peliculas/filter', queryString.join('&'));
  }
}
