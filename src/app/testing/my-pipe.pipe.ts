import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'myPipe',
})
export class MyPipePipe implements PipeTransform {
  transform(value: string): string {
    let returnValue = '$';
    Object.keys(value).forEach((index: string) => {
      console.log(index);
      if (parseInt(index) % 2 === 0) {
        returnValue += value[parseInt(index)].toUpperCase();
      } else {
        returnValue += value[parseInt(index)];
      }
    });
    return returnValue;
  }
}
