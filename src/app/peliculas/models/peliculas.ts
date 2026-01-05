import { ActorAutocomplete } from '../../actors/models/actor';

export interface Pelicula {
  id: number;
  title: string;
  releaseDate: Date;
  trailer: string;
  poster?: string;
  genderIds?: number[];
  cinesIds?: number[];
  onComing: boolean;
  inTheaters: boolean;
}

export interface PeliculaCreation {
  title: string;
  releaseDate: Date;
  trailer: string;
  poster?: File;
  genderIds?: number[];
  cinesIds?: number[];
  actors?: ActorAutocomplete[];
}
