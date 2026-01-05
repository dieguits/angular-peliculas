export interface Actor {
  id: number;
  name: string;
  dob: Date;
  picture?: string;
}

export interface ActorCreation {
  name: string;
  dob: Date;
  picture?: File;
}

export interface ActorAutocomplete {
  id: number;
  name: string;
  character: string;
  picture: string;
}
