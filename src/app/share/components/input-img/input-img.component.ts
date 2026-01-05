import {
  Component,
  computed,
  effect,
  input,
  OnInit,
  output,
} from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { toBase64 } from '../../functions/toBase64';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-input-img',
  imports: [MatButtonModule, CommonModule],
  templateUrl: './input-img.component.html',
  styleUrl: './input-img.component.scss',
})
export class InputImgComponent implements OnInit {
  public title = input.required<string>();
  public actualImage = input<string>();
  public fileSelected = output<File>();

  public internalImage: string | undefined = '';

  imageBase64?: string;
  fileName?: string;

  public ngOnInit(): void {
    console.log('this is the image updating on init:::: ', this.actualImage());
    if (this.actualImage() !== undefined) {
      this.internalImage = this.actualImage()?.toString();
    }
  }

  // public doubleCount = computed(() => {
  //   console.log('is doing the computing here::: ', this.actualImage());
  // });

  imageChange(event: Event) {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      const file: File = input.files[0];
      this.fileName = file.name;

      toBase64(file)
        .then((value: string) => (this.imageBase64 = value))
        .catch((error) => console.log(error));

      this.fileSelected.emit(file);
      this.internalImage = undefined;
    }
  }
}
