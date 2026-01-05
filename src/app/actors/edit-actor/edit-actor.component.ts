import { Component, input, numberAttribute } from '@angular/core';
import { Actor, ActorCreation } from '../models/actor';
import { ActorFormComponent } from '../actor-form/actor-form.component';

@Component({
  selector: 'app-edit-actor',
  imports: [ActorFormComponent],
  templateUrl: './edit-actor.component.html',
  styleUrl: './edit-actor.component.scss',
})
export class EditActorComponent {
  public id = input<number, unknown>(0, { transform: numberAttribute });

  actor: Actor = {
    id: 2,
    name: 'Tom Holland',
    dob: new Date('2021-09-09'),
    picture:
      'https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Tom_Holland_by_Gage_Skidmore.jpg/960px-Tom_Holland_by_Gage_Skidmore.jpg',
  };

  public saveChanges(actor: ActorCreation) {
    console.log(actor);
  }
}
