import { Component, inject, OnInit } from '@angular/core';
import { MenuComponent } from './share/components/menu/menu.component';
import { RouterOutlet } from '@angular/router';
import { SharedService } from './testing/services.testing/sharin.service';

@Component({
  selector: 'app-root',
  imports: [MenuComponent, RouterOutlet],
  standalone: true,
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss',
})
export class AppComponent {
  sharedService = inject(SharedService);

  constructor() {
    this.sharedService.value = 'Diego Armando Perez Ovalle';
  }
}
