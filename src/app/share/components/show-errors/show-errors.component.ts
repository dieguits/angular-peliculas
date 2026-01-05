import { Component, input, InputSignal } from '@angular/core';

@Component({
  selector: 'app-show-errors',
  imports: [],
  templateUrl: './show-errors.component.html',
  styleUrl: './show-errors.component.scss',
})
export class ShowErrorsComponent {
  errors: InputSignal<string[]> = input.required<string[]>();
}
