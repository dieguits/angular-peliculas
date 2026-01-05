import { Component, inject, input, OnInit, output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { provideNativeDateAdapter } from '@angular/material/core';
import { Actor, ActorCreation } from '../models/actor';
import { noFutureDates } from '../../share/functions/validation';
import { InputImgComponent } from '../../share/components/input-img/input-img.component';

@Component({
  selector: 'app-actor-form',
  standalone: true,
  imports: [
    MatButtonModule,
    RouterLink,
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatDatepickerModule,
    InputImgComponent,
  ],
  providers: [provideNativeDateAdapter()],
  templateUrl: './actor-form.component.html',
  styleUrl: './actor-form.component.scss',
})
export class ActorFormComponent implements OnInit {
  public actorModel = input<Actor>();
  public actorFormEmitter = output<ActorCreation>();

  private fb = inject(FormBuilder);
  public form = this.fb.group({
    name: [
      '',
      {
        validators: [Validators.required],
      },
    ],
    dob: new FormControl<Date | null>(null, {
      validators: [Validators.required, noFutureDates()],
    }),
    picture: new FormControl<File | string | null>(null),
  });

  ngOnInit(): void {
    if (
      this.actorModel()?.id !== undefined &&
      this.actorModel()?.name !== undefined
    ) {
      this.form.patchValue(this.actorModel() as Actor);
    }
  }

  public getErrorValue(controlName: string): string {
    let message = '';
    Object.keys(this.form.controls).forEach((control: string) => {
      if (controlName === control) {
        if (this.form.get(controlName)?.hasError('required')) {
          message = `${controlName} input field is required`;
        }

        if (this.form.get(controlName)?.hasError('firstLetterUpperCase')) {
          message = this.form
            .get(controlName)
            ?.getError('firstLetterUpperCase').message;
        }

        if (this.form.get(controlName)?.hasError('future')) {
          message = 'Date of birth must be before today';
        }
      }
    });

    return message;
  }

  public fileSelectedFn(file: File) {
    this.form.controls.picture.setValue(file);
  }

  public saveChanges() {
    if (!this.form.valid) {
      return;
    }
    const actorValues = this.form.value as ActorCreation;

    if (typeof actorValues.picture === 'string') {
      actorValues.picture = undefined;
    }

    this.actorFormEmitter.emit(actorValues);
  }
}
