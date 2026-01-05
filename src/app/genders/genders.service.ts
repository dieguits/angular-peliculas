import { inject, Injectable } from '@angular/core';
import { Gender, GenderCreation } from './model/genders.model';
import { Observable } from 'rxjs';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class GendersService {
  private http = inject(HttpClient);
  private genders: string = 'genders';
  private urlBase = `${environment.apiUrl}${this.genders}`;

  public getAll(): Observable<Gender[]> {
    return this.http.get<Gender[]>(`${this.urlBase}`);
  }

  public create(gender: GenderCreation) {
    return this.http.post(this.urlBase, gender);
  }
}
