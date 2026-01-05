export interface CampoPrueba {
  id?: number;
  name: string;
}

export interface CampoPrueba {
  lastName: string;
  name: string;
}

type ReadOnlyCampo = Readonly<CampoPrueba>;
type RequireCampo = Required<CampoPrueba>;

// function testing(value: RequireCampo) {
//   value = {
//     name: '',
//     lastName: ''
//   }
// }

export interface User {
  id: number;
  name: string;
  lastName: string;
  passwrod: string;
}

type CreateUser = Pick<User, 'name' | 'lastName'>;
export type GetUserExclude = Omit<User, 'id'>;
// type GetUser = Omit<User, 'password'>;

function getUser() {
  const createUse: CreateUser = {
    name: 'Diego',
    lastName: 'Armando',
  };

  const useritis: GetUserExclude = {
    name: '',
    lastName: '',
    passwrod: '',
  };
}

function createUser(createUser: CreateUser) {
  createUser.lastName;
}

const some: CampoPrueba = {
  name: '',
  id: 0,
  lastName: '',
};

type Some<T> = {
  id: number;
  name: string;
  parametros: T;
};

const come: Some<number> = {
  id: 9,
  name: 'Diego',
  parametros: 2,
};

const somethingElse: Some<number[]> = {
  id: 23,
  name: 'Armando',
  parametros: [2, 3, 4, 5],
};

const somethingUser: Some<CreateUser> = {
  id: 34,
  name: 'Dieguits',
  parametros: {
    name: 'Luiska',
    lastName: 'Prada',
  },
};

function doSomething2<T>(argument: T): void {
  const uses = argument;
  console.log(uses);
}

doSomething2('diego');
doSomething2(45);
doSomething2({
  name: 'Diego',
  lastName: 'Perex',
});

// console.log(come);

type Role = 'admin' | 'user' | 'guest';
type Permissions = 'save' | 'delete' | 'read' | 'write';

type UserPermissions = Record<Role, Permissions[]>;

const userPermissions: UserPermissions = {
  admin: ['save', 'delete', 'write', 'read'],
  user: ['save', 'read', 'write'],
  guest: ['read'],
};

type Colors = 'black' | 'red' | 'blue' | 'yellow' | 'orange';
type PrimaryColors = Exclude<Colors, 'black' | 'orange'>;
type RedColor = Extract<PrimaryColors, 'red'>;

type Name = string | undefined | null;
type notNuleableName = NonNullable<Name>;

class Person {
  constructor(public name: string, public lastName: string) {}
}

type PersonParameters = ConstructorParameters<typeof Person>;

function some2() {
  let personParam: PersonParameters = ['Diego', 'Perez'];
  console.log(personParam);
}

//utility template literal
type PhoneNumber = `+57 ${number}-${number}-${number}`;

const phone: PhoneNumber = '+57 322-730-8588';

function doSomething<T>(items: T[]): T[] {
  return new Array<T>().concat(items);
}

let arrayNum: number[] = doSomething([1, 2, 34, 4]);
