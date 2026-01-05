import {
  Component,
  EventEmitter,
  inject,
  input,
  OnInit,
  output,
} from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { firstLetterUpperCase } from '../../share/functions/validation';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { Gender, GenderCreation } from '../model/genders.model';

@Component({
  selector: 'app-gender-form',
  imports: [
    MatButtonModule,
    RouterLink,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
  ],
  templateUrl: './gender-form.component.html',
  styleUrl: './gender-form.component.scss',
})
export class GenderFormComponent implements OnInit {
  public genderModel = input<Gender>();
  public genderFormEmitter = output<GenderCreation>();

  private fb = inject(FormBuilder);
  public form = this.fb.group({
    id: 0,
    name: [
      '',
      {
        validators: [
          Validators.required,
          firstLetterUpperCase(),
          Validators.minLength(3),
          Validators.maxLength(15),
        ],
      },
    ],
  });

  ngOnInit(): void {
    if (
      this.genderModel()?.id !== undefined &&
      this.genderModel()?.name !== undefined
    ) {
      this.form.patchValue(this.genderModel() as Gender);
    }
  }

  public getErrorValue(controlName: string): string {
    let message = '';
    for (let control in this.form.controls) {
      if (controlName === control) {
        if (this.form.get(controlName)?.hasError('required')) {
          message = `${controlName} input field is required`;
        }

        if (this.form.get(controlName)?.hasError('maxlength')) {
          message = `${controlName} input field cannot has more than ${
            this.form.get(controlName)?.getError('maxlength').requiredLength
          } charactes.`;
        }

        if (this.form.get(controlName)?.hasError('firstLetterUpperCase')) {
          message = this.form
            .get(controlName)
            ?.getError('firstLetterUpperCase').message;
        }
      }
    }
    // Object.keys(this.form.controls).every((control) => {
    //   if (controlName === control) {
    //     if (this.form.get(controlName)?.hasError('required')) {
    //       message = `${controlName} input field is required`;
    //     }

    //     if (this.form.get(controlName)?.hasError('maxlength')) {
    //       message = `${controlName} input field cannot has more than ${
    //         this.form.get(controlName)?.getError('maxlength').requiredLength
    //       } charactes.`;
    //     }

    //     if (this.form.get(controlName)?.hasError('firstLetterUpperCase')) {
    //       message = this.form
    //         .get(controlName)
    //         ?.getError('firstLetterUpperCase').message;
    //     }
    //   }
    // });

    return message;
  }

  public saveChanges() {
    if (!this.form.valid) {
      return;
    }

    const genderValues = this.form.value as GenderCreation;

    this.genderFormEmitter.emit(genderValues);
  }
}
