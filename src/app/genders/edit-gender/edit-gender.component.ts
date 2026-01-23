import {
  Component,
  inject,
  input,
  numberAttribute,
  OnDestroy,
  OnInit,
} from '@angular/core';
import { Gender, GenderCreation } from '../model/genders.model';
import { GenderFormComponent } from '../gender-form/gender-form.component';
import { GendersService } from '../genders.service';
import { LoadingComponent } from '../../share/components/loading/loading.component';
import { ShowErrorsComponent } from '../../share/components/show-errors/show-errors.component';
import { getErrors } from '../../share/functions/getErrors';
import { Router } from '@angular/router';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-edit-gender',
  imports: [GenderFormComponent, LoadingComponent, ShowErrorsComponent],
  templateUrl: './edit-gender.component.html',
  styleUrl: './edit-gender.component.scss',
})
export class EditGenderComponent implements OnInit, OnDestroy {
  public id = input<number, unknown>(0, { transform: numberAttribute });

  public genderModel!: Gender;
  errors: string[] = [];

  genderService = inject(GendersService);
  router = inject(Router);
  private destroyed$ = new Subject<void>();

  ngOnInit(): void {
    this.getGenderById();
  }

  ngOnDestroy(): void {
    this.destroyed$.next();
    this.destroyed$.complete();
  }

  private getGenderById() {
    this.genderService.getGenderById(this.id()).subscribe((gender: Gender) => {
      this.genderModel = gender;
    });
  }

  public saveChanges(genderObject: GenderCreation) {
    this.genderService
      .updateGender(this.id(), genderObject)
      .pipe(takeUntil(this.destroyed$))
      .subscribe({
        next: () => {
          this.router.navigate(['/genders']);
        },
        error: (err: any) => {
          const errors = getErrors(err);
          this.errors = errors;
        },
      });
  }
}
