import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'truncate',
})
export class TruncatePipe implements PipeTransform {
  // transform(value: string, max:number= 10, append:string="***"): string {
  //   return value && value.length > max
  //     ? `${value.slice(0, max)}${append}`
  //     : value;
  // }


  transform(
    value: string,
    options: {
      max?: number;
      append?: string;
    } = {}
  ): string {
    const { max = 10, append = '...' } = options;

    return value.length > max ? value.slice(0, max) + append : value;
  }
}
