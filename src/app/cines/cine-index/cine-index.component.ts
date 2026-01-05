import { Component } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-cine-index',
  imports: [RouterLink, MatButtonModule],
  templateUrl: './cine-index.component.html',
  styleUrl: './cine-index.component.scss',
})
export class CineIndexComponent {}
