import { Component, inject, input, OnInit, output } from '@angular/core';
import {
  FormBuilder,
  FormControl,
  ReactiveFormsModule,
  Validators,
} from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { RouterLink } from '@angular/router';
import { InputImgComponent } from '../../share/components/input-img/input-img.component';
import { Pelicula, PeliculaCreation } from '../models/peliculas';
import { SelectorMultiple } from '../../share/models/multipleSelector.model';
import { SelectorMultipleComponent } from '../../share/components/selector-multiple/selector-multiple.component';
import { AutocompleteActorsComponent } from '../../actors/autocomplete-actors/autocomplete-actors.component';
import { ActorAutocomplete } from '../../actors/models/actor';

@Component({
  selector: 'app-pelicula-form',
  imports: [
    MatFormFieldModule,
    ReactiveFormsModule,
    MatInputModule,
    MatButtonModule,
    RouterLink,
    MatDatepickerModule,
    InputImgComponent,
    SelectorMultipleComponent,
    AutocompleteActorsComponent,
  ],
  templateUrl: './pelicula-form.component.html',
  styleUrl: './pelicula-form.component.scss',
})
export class PeliculaFormComponent implements OnInit {
  public peliculaModel = input<Pelicula>();
  public selectedGenders = input.required<SelectorMultiple[]>();
  public notSelectedGenders = input.required<SelectorMultiple[]>();
  public selectedCines = input.required<SelectorMultiple[]>();
  public notSelectedCines = input.required<SelectorMultiple[]>();
  public actorsMovieSelected = input.required<ActorAutocomplete[]>();
  public peliculaEmitter = output<PeliculaCreation>();

  private fb = inject(FormBuilder);
  public form = this.fb.group({
    title: ['', [Validators.required]],
    releaseDate: new FormControl<Date | null>(null, [Validators.required]),
    trailer: '',
    poster: new FormControl<File | string | null>(null),
  });

  ngOnInit(): void {
    if (this.peliculaModel() !== undefined) {
      this.form.patchValue(this.peliculaModel() as Pelicula);
    }
  }

  public getErrorValue(controlName: string): string {
    let message = '';
    Object.keys(this.form.controls).forEach((control: string) => {
      if (controlName === control) {
        if (this.form.get(controlName)?.hasError('required')) {
          message = `${controlName} input field is required`;
        }

        // if (this.form.get(controlName)?.hasError('firstLetterUpperCase')) {
        //   message = this.form
        //     .get(controlName)
        //     ?.getError('firstLetterUpperCase').message;
        // }

        // if (this.form.get(controlName)?.hasError('future')) {
        //   message = 'Date of birth must be before today';
        // }
      }
    });

    return message;
  }

  fileSelected(file: File) {
    this.form.controls.poster.setValue(file);
  }

  saveChanges() {
    if (!this.form.valid) {
      return;
    }

    const gendersIds = this.selectedGenders().map((val) => val.key);
    const peliculaValues = this.form.value as PeliculaCreation;
    peliculaValues.genderIds = gendersIds;

    const cinesIds = this.selectedCines().map((cines) => cines.key);
    peliculaValues.cinesIds = cinesIds;

    peliculaValues.actors = this.actorsMovieSelected();

    this.peliculaEmitter.emit(peliculaValues);
  }
}
