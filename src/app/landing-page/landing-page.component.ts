import { Component, OnInit } from '@angular/core';
import { ListadoPeliculasComponent } from '../peliculas/listado-peliculas/listado-peliculas.component';
import { Pelicula } from '../peliculas/models/peliculas';

@Component({
  selector: 'app-landing-page',
  imports: [ListadoPeliculasComponent],
  templateUrl: './landing-page.component.html',
  styleUrl: './landing-page.component.scss',
})
export class LandingPageComponent implements OnInit {
  public peliculasEnCines!: Pelicula[];
  public peliculasProximosEstrenos!: Pelicula[];

  ngOnInit(): void {
    this.callMovies();
  }

  processRated(rate: number) {
    alert(`Calificacion otorgada: ${rate}`);
  }

  private callMovies(): void {
    setTimeout(() => {
      this.peliculasEnCines = [
        {
          id: 1,
          title: 'Inside Out 2',
          releaseDate: new Date(),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?20240514232832',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 2,
          title: 'Moana 2',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/7/73/Moana_2_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 3,
          title: 'Bad Boys: Ride or Die',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/8/8b/Bad_Boys_Ride_or_Die_%282024%29_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 4,
          title: 'Deadpool & Wolverine',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Deadpool_%26_Wolverine_poster.jpg/220px-Deadpool_%26_Wolverine_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 5,
          title: 'Oppenheimer',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/Oppenheimer_%28film%29.jpg/220px-Oppenheimer_%28film%29.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 1,
          title: 'The Flash',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/The_Flash_%28film%29_poster.jpg/220px-The_Flash_%28film%29_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
      ];

      this.peliculasProximosEstrenos = [
        {
          id: 1,
          title: 'Inside Out 2',
          releaseDate: new Date(),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/f/f7/Inside_Out_2_poster.jpg?20240514232832',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 1,
          title: 'Moana 2',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/7/73/Moana_2_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 1,
          title: 'Bad Boys: Ride or Die',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/8/8b/Bad_Boys_Ride_or_Die_%282024%29_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 1,
          title: 'Deadpool & Wolverine',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/4/4c/Deadpool_%26_Wolverine_poster.jpg/220px-Deadpool_%26_Wolverine_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 1,
          title: 'Oppenheimer',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/4/4a/Oppenheimer_%28film%29.jpg/220px-Oppenheimer_%28film%29.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
        {
          id: 1,
          title: 'The Flash',
          releaseDate: new Date('2016-05-03'),
          trailer: '',
          poster:
            'https://upload.wikimedia.org/wikipedia/en/thumb/e/ed/The_Flash_%28film%29_poster.jpg/220px-The_Flash_%28film%29_poster.jpg',
          genderIds: [1, 3],
          cinesIds: [2, 4],
          onComing: false,
          inTheaters: true,
        },
      ];
    }, 3000);
  }
}
