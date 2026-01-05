import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'calculate',
})
export class CalculatePipe implements PipeTransform {
  transform(value: number, ...args: number[]): unknown {
    console.log(value, ' - ', args[0], args[1]);
    const result = value * parseInt(args[0].toString());
    return `${value} - Operation:  ${result}`;
    // return alert('something');
  }
}
