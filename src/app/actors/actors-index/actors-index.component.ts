import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';
import { MyPipePipe } from '../../testing/my-pipe.pipe';
import { MyDirectiveDirective } from '../../testing/my-directive.directive';

@Component({
  selector: 'app-actors-index',
  imports: [RouterLink, MatButtonModule, MyPipePipe, MyDirectiveDirective],
  templateUrl: './actors-index.component.html',
  styleUrl: './actors-index.component.scss',
})
export class ActorsIndexComponent {
  public title: string = 'actors';
}
