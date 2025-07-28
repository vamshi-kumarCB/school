import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lPA'
})
export class LPAPipe implements PipeTransform {

  transform(value: unknown, ...args: unknown[]): unknown {
    return value+" LPA";
  }

}
