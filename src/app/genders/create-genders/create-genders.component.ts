import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { GenderFormComponent } from '../gender-form/gender-form.component';
import { GenderCreation } from '../model/genders.model';
import { GendersService } from '../genders.service';
import { getErrors } from '../../share/functions/getErrors';
import { ShowErrorsComponent } from '../../share/components/show-errors/show-errors.component';

@Component({
  selector: 'app-create-genders',
  imports: [GenderFormComponent, ShowErrorsComponent],
  templateUrl: './create-genders.component.html',
  styleUrl: './create-genders.component.scss',
})
export class CreateGendersComponent {
  private genderService = inject(GendersService);

  public router = inject(Router);
  public errors: string[] = [];

  constructor() {
    // this.genderService.getAll().subscribe({
    //   next: (resp) => {
    //     console.log(resp);
    //   },
    //   error: (err) => {
    //     console.log('the error hapenning =>> ', err);
    //   },
    // });
  }

  public saveChanges(gender: GenderCreation) {
    this.genderService.create(gender).subscribe({
      next: () => {
        this.router.navigate(['/genders']);
      },
      error: (err) => {
        const errors = getErrors(err);
        this.errors = errors;
      },
    });
  }
}
