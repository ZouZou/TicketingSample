import { Directive } from '@angular/core';

@Directive({
  selector: 'label[appLabel]',
  host: {
    class: 'app-label',
  },
})
export class LabelDirective {}
