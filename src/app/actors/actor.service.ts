import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment';
import { Actor, ActorCreation } from './models/actor';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ActorService {
  private http = inject(HttpClient);
  private urlBase = `${environment.apiUrl}actors`;

  public createActor(actor: ActorCreation): Observable<Actor> {
    const formData = this.buildFormData(actor);

    return this.http.post<Actor>(`${this.urlBase}`, formData);
  }

  private buildFormData(actor: ActorCreation): FormData {
    const formData = new FormData();

    formData.append('name', actor.name);
    formData.append('dateOfBirth', actor.dob.toISOString().split('T')[0]);

    if (actor.picture) {
      formData.append('picture', actor.picture);
    }

    return formData;
  }
}
