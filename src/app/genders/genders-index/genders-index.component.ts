import { Component, inject, OnDestroy, OnInit } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { GendersService } from '../genders.service';
import { Gender } from '../model/genders.model';
import { GenericListComponent } from '../../share/components/generic-list/generic-list.component';
import { MatTableModule } from '@angular/material/table';
import { HttpResponse } from '@angular/common/http';
import { Pagination } from '../../share/models/pagination';
import { MatPaginatorModule, PageEvent } from '@angular/material/paginator';
import { SweetAlert2Module } from '@sweetalert2/ngx-sweetalert2';
import { Subject, takeUntil } from 'rxjs';

@Component({
  selector: 'app-genders-index',
  imports: [
    RouterLink,
    MatButtonModule,
    GenericListComponent,
    MatTableModule,
    MatPaginatorModule,
    SweetAlert2Module,
  ],
  templateUrl: './genders-index.component.html',
  styleUrl: './genders-index.component.scss',
})
export class GendersIndexComponent implements OnInit, OnDestroy {
  public genderService = inject(GendersService);
  public genders!: Gender[];
  public columnsToShow = ['id', 'name', 'actions'];
  public totalRegistries!: number;
  public pagination: Pagination = { page: 1, recordsPerPage: 5 };

  private destroy$ = new Subject<void>();

  ngOnInit(): void {
    this.loadGenders();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  loadGenders() {
    this.genderService
      .getWithPagination(this.pagination)
      .pipe(takeUntil(this.destroy$))
      .subscribe((response: HttpResponse<Array<Gender>>) => {
        this.genders = response.body as Array<Gender>;
        const header = response.headers.get(
          'register-quantity-total'
        ) as string;
        this.totalRegistries = parseInt(header, 10);
      });
  }

  updatePagination(data: PageEvent) {
    this.pagination = {
      page: data.pageIndex + 1,
      recordsPerPage: data.pageSize,
    };

    this.loadGenders();
  }

  deleteGenderById(id: number) {
    this.genderService.deleteGender(id).subscribe(() => {
      this.pagination = { page: 1, recordsPerPage: 5 };
      this.loadGenders();
    });
  }
}
