import { Component } from '@angular/core';
import { ActorFormComponent } from '../actor-form/actor-form.component';
import { GenderCreation } from '../../genders/model/genders.model';

@Component({
  selector: 'app-create-actors',
  imports: [ActorFormComponent],
  templateUrl: './create-actors.component.html',
  styleUrl: './create-actors.component.scss',
})
export class CreateActorsComponent {
  public saveChanges(actor: GenderCreation) {
    console.log('this is the actor:::: ', actor);
  }
}
