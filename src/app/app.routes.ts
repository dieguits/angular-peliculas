import { Routes } from '@angular/router';
import { LandingPageComponent } from './landing-page/landing-page.component';
import { GendersIndexComponent } from './genders/genders-index/genders-index.component';
import { CreateGendersComponent } from './genders/create-genders/create-genders.component';
import { ActorsIndexComponent } from './actors/actors-index/actors-index.component';
import { CreateActorsComponent } from './actors/create-actors/create-actors.component';
import { CineIndexComponent } from './cines/cine-index/cine-index.component';
import { CreateCineComponent } from './cines/create-cine/create-cine.component';
import { CrearPeliculaComponent } from './peliculas/crear-pelicula/crear-pelicula.component';
import { EditGenderComponent } from './genders/edit-gender/edit-gender.component';
import { EditActorComponent } from './actors/edit-actor/edit-actor.component';
import { EditCineComponent } from './cines/edit-cine/edit-cine.component';
import { EditPeliculaComponent } from './peliculas/edit-pelicula/edit-pelicula.component';
import { PeliculasFilterComponent } from './peliculas/peliculas-filter/peliculas-filter.component';
import { TestingTaskComponent } from './testing/testing-task/testing-task.component';

export const routes: Routes = [
  {
    path: '',
    component: LandingPageComponent,
  },
  {
    path: 'genders',
    component: GendersIndexComponent,
  },
  {
    path: 'genders/create',
    component: CreateGendersComponent,
  },
  {
    path: 'genders/edit/:id',
    component: EditGenderComponent,
  },
  {
    path: 'actors',
    component: ActorsIndexComponent,
  },
  {
    path: 'actors/create',
    component: CreateActorsComponent,
  },
  {
    path: 'actors/edit/:id',
    component: EditActorComponent,
  },
  {
    path: 'cines',
    component: CineIndexComponent,
  },
  {
    path: 'cines/create',
    component: CreateCineComponent,
  },
  {
    path: 'cines/edit/:id',
    component: EditCineComponent,
  },
  {
    path: 'peliculas/create',
    component: CrearPeliculaComponent,
  },
  {
    path: 'peliculas/edit/:id',
    component: EditPeliculaComponent,
  },
  {
    path: 'peliculas/filter',
    component: PeliculasFilterComponent,
  },
  {
    path: 'testing',
    component: TestingTaskComponent,
  },
  {
    path: '**',
    redirectTo: '',
  },
];
