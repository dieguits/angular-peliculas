import { inject, Injectable } from '@angular/core';
import { Gender, GenderCreation } from './model/genders.model';
import { Observable } from 'rxjs';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { environment } from '../../environments/environment';
import { Pagination } from '../share/models/pagination';
import { buildQueryParams } from '../share/functions/buildQueryParams';

@Injectable({
  providedIn: 'root',
})
export class GendersService {
  private http = inject(HttpClient);
  private genders: string = 'genders';
  private urlBase = `${environment.apiUrl}${this.genders}`;

  public getWithPagination(
    pagination: Pagination
  ): Observable<HttpResponse<Gender[]>> {
    let queryParams = buildQueryParams(pagination);
    return this.http.get<Gender[]>(`${this.urlBase}`, {
      params: queryParams,
      observe: 'response',
    });
  }

  public getGenderById(id: number): Observable<Gender> {
    return this.http.get<Gender>(`${this.urlBase}/${id}`);
  }

  public updateGender(id: number, gender: GenderCreation) {
    return this.http.put(`${this.urlBase}/${id}`, gender);
  }

  public create(gender: GenderCreation) {
    return this.http.post(this.urlBase, gender);
  }

  public deleteGender(id: number) {
    return this.http.delete(`${this.urlBase}/${id}`);
  }
}
