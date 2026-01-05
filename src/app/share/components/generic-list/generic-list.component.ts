import { AfterViewInit, Component, input, Input, OnInit } from '@angular/core';
import { Pelicula } from '../../../peliculas/models/peliculas';
@Component({
  selector: 'app-generic-list',
  imports: [],
  templateUrl: './generic-list.component.html',
  styleUrl: './generic-list.component.scss',
})
export class GenericListComponent implements AfterViewInit {
  // @Input({ required: true })
  // listado!: Pelicula[];

  listado = input.required<any[]>();

  ngAfterViewInit(): void {
    console.log('this is the list coming ::: ', this.listado());
  }
}
