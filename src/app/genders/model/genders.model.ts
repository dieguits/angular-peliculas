export interface Gender {
  id: number;
  name: string;
}

export type GenderCreation = Pick<Gender, 'name'>;
