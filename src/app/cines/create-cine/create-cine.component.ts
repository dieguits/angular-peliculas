import { Component } from '@angular/core';
import { CineCreation } from '../models/cine';
import { CineFormComponent } from '../cine-form/cine-form.component';

@Component({
  selector: 'app-create-cine',
  imports: [CineFormComponent],
  templateUrl: './create-cine.component.html',
  styleUrl: './create-cine.component.scss',
})
export class CreateCineComponent {
  public saveChanges(cine: CineCreation) {
    console.log('Creation cine ::: ', cine);
  }
}
