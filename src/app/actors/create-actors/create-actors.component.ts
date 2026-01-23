import { Component, inject, OnDestroy } from '@angular/core';
import { ActorFormComponent } from '../actor-form/actor-form.component';
import { ActorService } from '../actor.service';
import { Router } from '@angular/router';
import { ActorCreation } from '../models/actor';
import { getErrors } from '../../share/functions/getErrors';
import { ShowErrorsComponent } from '../../share/components/show-errors/show-errors.component';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-create-actors',
  imports: [ActorFormComponent, ShowErrorsComponent],
  templateUrl: './create-actors.component.html',
  styleUrl: './create-actors.component.scss',
})
export class CreateActorsComponent implements OnDestroy {
  actorService = inject(ActorService);
  router = inject(Router);
  errors: string[] = [];
  subscription$ = new Subscription();

  ngOnDestroy(): void {
    this.subscription$.unsubscribe();
  }

  public saveChanges(actor: ActorCreation) {
    this.subscription$.add(
      this.actorService.createActor(actor).subscribe({
        next: () => {
          this.router.navigate(['/actors']);
        },
        error: (err) => {
          const errors = getErrors(err);
          this.errors = errors;
        },
      })
    );
  }
}
