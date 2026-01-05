import { Component, input, numberAttribute } from '@angular/core';
import { Gender, GenderCreation } from '../model/genders.model';
import { GenderFormComponent } from '../gender-form/gender-form.component';

@Component({
  selector: 'app-edit-gender',
  imports: [GenderFormComponent],
  templateUrl: './edit-gender.component.html',
  styleUrl: './edit-gender.component.scss',
})
export class EditGenderComponent {
  public id = input<number, unknown>(0, { transform: numberAttribute });

  public genderModel: Gender = {
    id: 1,
    name: 'Comedi',
  };

  public saveChanges(genderObject: GenderCreation) {
    console.log('Editing gender::: ', genderObject);
  }
}
