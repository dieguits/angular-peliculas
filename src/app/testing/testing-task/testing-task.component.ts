import { AsyncPipe } from '@angular/common';
import { Component, inject, linkedSignal, OnInit } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { interval, map, Observable, of, Subscription, switchMap } from 'rxjs';
import { GenderService } from '../services.testing/genders.service';
import { Gender } from '../../genders/model/genders.model';
import { SharedService } from '../services.testing/sharin.service';
import { CalculatePipe } from '../calculate.pipe';
import { ProjectionComponent } from '../projection/projection.component';
import { HttpClient } from '@angular/common/http';
import { SmallTaskComponent } from '../small-task/small-task.component';
import { GetUserExclude } from '../interfaces';

@Component({
  selector: 'app-testing-task',
  imports: [AsyncPipe, CalculatePipe, ProjectionComponent, SmallTaskComponent],
  templateUrl: './testing-task.component.html',
  styleUrl: './testing-task.component.scss',
})
export class TestingTaskComponent implements OnInit {
  public incrementalValue: number = 0;
  public gender$!: Observable<Gender[]>;
  private genderService = inject(GenderService);
  public sharedService = inject(SharedService);
  private http = inject(HttpClient);
  private user$ = this.http.get<any[]>(
    'https://jsonplaceholder.typicode.com/users'
  );

  public user: GetUserExclude = {
    lastName: '',
    name: '',
    passwrod: '',
    // id: 98
  };

  users = //linkedSignal(
    toSignal(this.user$, {
      initialValue: [],
    });
  // );

  observable = interval(1000);
  subscription$ = new Subscription();
  flag: boolean = true;

  constructor() {
    this.gender$ = this.genderService.getAllGenders();
  }

  ngOnInit(): void {
    this.gender$.subscribe((val) => {
      console.log('here the values :::: ', val);
    });

    this.sharedService.value.subscribe((val: string) => {
      console.log('this is the value::: ', val);
    });

    of(2, 6, 9)
      .pipe(switchMap((val) => of(val * 2, val)))
      .subscribe((result) => {
        console.log('here the result:: ', result);
      });

    console.log(this.user$.subscribe(console.log));
  }

  public removeUser() {
    if (this.users().length > 0) {
      this.users().splice(0, 1);
    }
  }

  start() {
    const switched = of(1, 2, 3).pipe(switchMap((x) => of(x, x ** 2, x ** 3)));
    switched.subscribe((x) => console.log(x));
    of(1, 2, 3)
      .pipe(switchMap((x) => of(x, 'Diego ' + x, x * 2, x ** 3)))
      .subscribe((val) => console.log('The Of subscription value::: ', val));
    console.log('Operation:::: ', 2 ** 3);
    console.log('Operation:::: ', 2 ** 4);
    if (this.flag) {
      this.subscription$ = this.observable.subscribe(() => {
        this.incrementalValue += 1;
      });
      this.flag = false;
    }
  }

  stop() {
    this.flag = true;
    this.subscription$.unsubscribe();
    console.log('we are trying to cancel');
  }

  clear() {
    this.subscription$.unsubscribe();
    this.incrementalValue = 0;
    this.flag = true;
  }
}
