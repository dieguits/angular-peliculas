import { Component, inject } from '@angular/core';
import { SharedService } from '../services.testing/sharin.service';

@Component({
  selector: 'app-small-task',
  imports: [],
  templateUrl: './small-task.component.html',
  styleUrl: './small-task.component.scss',
})
export class SmallTaskComponent {
  private sharingService = inject(SharedService);

  changeValue() {
    this.sharingService.signalValue = "Dieguit's Armando";
  }
}
