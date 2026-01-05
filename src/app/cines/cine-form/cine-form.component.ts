import {
  Component,
  inject,
  input,
  InputSignal,
  OnInit,
  output,
} from '@angular/core';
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
import { Cine, CineCreation } from '../models/cine';
import { firstLetterUpperCase } from '../../share/functions/validation';
import { MapComponent } from '../../share/components/map/map.component';
import { Coordenada } from '../../share/components/map/models/coordenada';

@Component({
  selector: 'app-cine-form',
  imports: [
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    RouterLink,
    MapComponent,
  ],
  templateUrl: './cine-form.component.html',
  styleUrl: './cine-form.component.scss',
})
export class CineFormComponent implements OnInit {
  public cineModel = input<Cine>({ id: 0, name: '', latitud: 0, longitud: 0 });
  public cineEmitter = output<CineCreation>();

  public initCoordenadas: Coordenada[] = [];

  private fb = inject(FormBuilder);

  public form = this.fb.group({
    name: ['', { validators: [Validators.required, firstLetterUpperCase()] }],
    latitud: new FormControl<number | null>(null, [Validators.required]),
    longitud: new FormControl<number | null>(null, [Validators.required]),
  });

  ngOnInit(): void {
    if (this.cineModel() !== undefined) {
      this.form.patchValue(this.cineModel() as Cine);
      this.initCoordenadas.push({
        latitud:
          this.cineModel()?.latitud !== undefined
            ? this.cineModel()?.latitud
            : 0,
        longitud:
          this.cineModel()?.longitud !== undefined
            ? this.cineModel().longitud
            : 0,
      });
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
      }
    });

    return message;
  }

  public coordenadaSelected(coordenada: Coordenada) {
    this.form.patchValue(coordenada);
  }

  public saveChanges() {
    if (!this.form.valid) {
      return;
    }

    const cineValues = this.form.value as CineCreation;
    this.cineEmitter.emit(cineValues);
  }
}
