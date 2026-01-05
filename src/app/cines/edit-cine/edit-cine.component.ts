import { Component, input, numberAttribute } from '@angular/core';
import { CineFormComponent } from '../cine-form/cine-form.component';
import { CineCreation } from '../models/cine';

@Component({
  selector: 'app-edit-cine',
  imports: [CineFormComponent],
  templateUrl: './edit-cine.component.html',
  styleUrl: './edit-cine.component.scss',
})
export class EditCineComponent {
  public id = input<number, unknown>(0, { transform: numberAttribute });
  public cine = {
    id: 1,
    name: 'Acropolis',
    latitud: 7.094152,
    longitud: -73.108863,
  };

  public saveChanges(cine: CineCreation) {
    console.log('this is the cine: ', cine);
  }
}
