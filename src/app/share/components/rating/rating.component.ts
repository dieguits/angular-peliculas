import { NgClass } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-rating',
  imports: [MatIconModule, NgClass],
  templateUrl: './rating.component.html',
  styleUrl: './rating.component.scss',
})
export class RatingComponent {
  @Input({ required: true, transform: (value: number) => Array(value).fill(0) })
  maxRating!: number[];

  @Input()
  ratingSelected = 0;

  @Output()
  rated = new EventEmitter<number>();

  previusRaring: number = 0;

  manageMouseEnter(index: number): void {
    this.ratingSelected = index + 1;
  }

  manageMouseLeave(): void {
    if (this.previusRaring !== 0) {
      this.ratingSelected = this.previusRaring;
    } else {
      this.ratingSelected = 0;
    }
  }

  starClick(index: number): void {
    this.ratingSelected = index + 1;
    this.previusRaring = this.ratingSelected;
    this.rated.emit(this.ratingSelected);
  }
}
