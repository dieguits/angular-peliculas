import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Gender } from '../../genders/model/genders.model';
import { Observable, shareReplay } from 'rxjs';

const url: string = 'https://localhost:7162/api/genders';

@Injectable({
  providedIn: 'root',
})
export class GenderService {
  private http = inject(HttpClient);

  public getAllGenders(): Observable<Gender[]> {
    return this.http.get<Gender[]>(`${url}`).pipe(shareReplay());
  }
}
