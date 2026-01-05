import { Component, input, InputSignal, viewChild } from '@angular/core';
import { FormControl, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import {
  MatAutocompleteModule,
  MatAutocompleteSelectedEvent,
} from '@angular/material/autocomplete';
import { MatTable, MatTableModule } from '@angular/material/table';
import { ActorAutocomplete } from '../models/actor';
import {
  CdkDragDrop,
  DragDropModule,
  moveItemInArray,
} from '@angular/cdk/drag-drop';

@Component({
  selector: 'app-autocomplete-actors',
  imports: [
    MatAutocompleteModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatIconModule,
    FormsModule,
    MatTableModule,
    MatInputModule,
    DragDropModule,
  ],
  templateUrl: './autocomplete-actors.component.html',
  styleUrl: './autocomplete-actors.component.scss',
})
export class AutocompleteActorsComponent {
  table = viewChild(MatTable);

  public control = new FormControl();

  actorsMovieSelected = input.required<ActorAutocomplete[]>();

  actors: ActorAutocomplete[] = [
    {
      id: 1,
      name: 'Tom Holland',
      character: '',
      picture:
        'https://imgs.search.brave.com/KTXoHI5uPs-KnpfNwPT4JNI4UTKyH-aY87IVV4wWGGE/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly91cGxv/YWQud2lraW1lZGlh/Lm9yZy93aWtpcGVk/aWEvY29tbW9ucy90/aHVtYi8zLzNjL1Rv/bV9Ib2xsYW5kX2J5/X0dhZ2VfU2tpZG1v/cmUuanBnLzUxMnB4/LVRvbV9Ib2xsYW5k/X2J5X0dhZ2VfU2tp/ZG1vcmUuanBn',
    },
    {
      id: 2,
      name: 'Tom Hanks',
      character: '',
      picture:
        'https://en.wikipedia.org/wiki/Tom_Hanks#/media/File:TomHanksPrincEdw031223_(11_of_41)_(cropped).jpg',
    },
    {
      id: 3,
      name: 'Samuel L. Jackson',
      character: '',
      picture:
        'https://en.wikipedia.org/wiki/Samuel_L._Jackson#/media/File:SamuelLJackson.jpg',
    },
  ];

  tableColumns = ['picture', 'name', 'character', 'actions'];

  public actorSelected(actor: MatAutocompleteSelectedEvent) {
    if (
      this.actorsMovieSelected().find(
        (actorSelected) => actorSelected.id === actor.option.value.id
      )?.id === undefined
    ) {
      this.actorsMovieSelected().push(actor.option.value);
      this.table()?.renderRows();
      console.log(
        'we are doing something here:::: ',
        this.actorsMovieSelected()
      );
    }
    this.control.patchValue('');
  }

  public delete(actor: ActorAutocomplete) {
    const index = this.actorsMovieSelected().findIndex(
      (actorSelected) => actorSelected.id === actor.id
    );

    this.actorsMovieSelected().splice(index, 1);
    this.table()?.renderRows();
  }

  finishDrag(event: CdkDragDrop<InputSignal<ActorAutocomplete[]>>) {
    const previousIndex = this.actorsMovieSelected().findIndex(
      (actor) => actor === event.item.data
    );

    moveItemInArray(
      this.actorsMovieSelected(),
      previousIndex,
      event.currentIndex
    );
    this.table()?.renderRows();
  }
}
