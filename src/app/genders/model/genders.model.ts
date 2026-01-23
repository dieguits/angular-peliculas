import { HttpClient } from '@angular/common/http';
import {
  Component,
  inject,
  Injectable,
  OnDestroy,
  OnInit,
} from '@angular/core';
import {
  MatAutocomplete,
  MatAutocompleteModule,
} from '@angular/material/autocomplete';
import { MatInputModule } from '@angular/material/input';
import {
  BehaviorSubject,
  debounce,
  debounceTime,
  finalize,
  map,
  Observable,
  Subject,
  switchMap,
  take,
  takeUntil,
} from 'rxjs';
import { getErrors } from '../../share/functions/getErrors';

export interface Gender {
  id: number;
  name: string;
}

export type GenderCreation = Pick<Gender, 'name'>;
type SomeGender = Partial<Gender>;
type AllGender = Required<Gender>;

// =================================
// THIS IS NOT PART OF THE PROJECT =
// =================================
export interface Gender {
  lastName?: string;
}

enum GENDER {
  MALE = 'MALE',
  FEMALE = 'FEMALE',
}

interface Person {
  id: number;
  name: string;
  lastName: string;
  dob: Date;
  address: string;
  employee: boolean;
  gender: GENDER.MALE | GENDER.FEMALE;
}

type PersonCreation = Pick<Person, 'name' | 'lastName' | 'address' | 'gender'>;
type PersonWithoutId = Omit<Person, 'id'>;
@Component({
  selector: 'app-component',
  standalone: true,
  imports: [MatInputModule, MatAutocomplete],
  template: `<!-- Comments -->
    @if(true) {
    <h1>This is my template</h1>
    }@else {
    <h3>Nothing to show</h3>
    } `,
  styles: `
  body {
    backgroundColor: gray;
  }

  h1 { 
    color: blue;
  }
  
  `,
  providers: [],
})
export class LiteralComponent implements OnInit, OnDestroy {
  myService = inject(LiteralService);
  destroy$ = new Subject<void>();

  constructor() {
    const person: PersonCreation = {
      name: '',
      lastName: '',
      address: '',
      gender: GENDER.MALE,
    };
  }

  private genderNotRequired: SomeGender = {
    name: '',
  };

  private genderAll: AllGender = {
    id: 1,
    name: 'Diego',
    lastName: 'Perez',
  };

  ngOnInit(): void {
    this.myService.myData$
      .pipe(
        takeUntil(this.destroy$),
        debounceTime(500),
        switchMap(() => {
          return '';
        }),
        finalize(() => {
          //Stop the loader
        })
      )
      .subscribe({
        next: (value: string) => {
          console.log('This is the value: ', value);
        },
        error: (err) => {
          const errorValues = getErrors(err);
        },
      });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}

@Injectable({
  providedIn: 'root',
})
export class LiteralService {
  private _myData: BehaviorSubject<string> = new BehaviorSubject<string>('');

  set myData(value: string) {
    this._myData.next(value);
  }

  get myData$() {
    return this._myData.asObservable();
  }

  get myData() {
    return this._myData.value;
  }

  http = inject(HttpClient);

  getAll() {
    return this.http.get(''); //.pipe(map((object) => myAdapter(object))); this is to adapt the information coming from back
  }
}
