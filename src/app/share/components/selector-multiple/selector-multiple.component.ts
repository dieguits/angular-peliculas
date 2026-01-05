import { Component, input } from '@angular/core';
import { SelectorMultiple } from '../../models/multipleSelector.model';

@Component({
  selector: 'app-selector-multiple',
  imports: [],
  templateUrl: './selector-multiple.component.html',
  styleUrl: './selector-multiple.component.scss',
})
export class SelectorMultipleComponent {
  selectedValues = input.required<SelectorMultiple[]>();
  notSelectedValues = input.required<SelectorMultiple[]>();

  selectElement(element: SelectorMultiple, index: number) {
    this.selectedValues().push(element);
    this.notSelectedValues().slice(index, 1);
  }

  unSelectElement(element: SelectorMultiple, index: number) {
    this.notSelectedValues().push(element);
    this.selectedValues().slice(index, 1);
  }

  selectAll() {
    this.selectedValues().push(...this.notSelectedValues());
    this.notSelectedValues().length = 0;
  }

  unSelectAll() {
    this.notSelectedValues().push(...this.selectedValues());
    this.selectedValues().length = 0;
  }
}
