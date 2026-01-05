import { Component, inject, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { GendersService } from '../genders.service';
import { Gender } from '../model/genders.model';
import { GenericListComponent } from '../../share/components/generic-list/generic-list.component';
import { MatTableModule } from '@angular/material/table';

@Component({
  selector: 'app-genders-index',
  imports: [RouterLink, MatButtonModule, GenericListComponent, MatTableModule],
  templateUrl: './genders-index.component.html',
  styleUrl: './genders-index.component.scss',
})
export class GendersIndexComponent implements OnInit {
  public genderService = inject(GendersService);
  public genders!: Gender[];
  public columnsToShow = ['id', 'name', 'actions'];

  ngOnInit(): void {
    this.genderService.getAll().subscribe((genders: Gender[]) => {
      this.genders = genders;
    });
  }
}
