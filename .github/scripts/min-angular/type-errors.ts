/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: every template line that ends with an `expect-error` HTML comment must be
 * reported, and nothing else. It proves that the template type checker still sees the casted and
 * narrowed types there. Kept out of Prettier: it would move the comments to a line of their own.
 */
import { Component } from '@angular/core';
import {
  NgAsAliasPipe,
  NgAsContextDirective,
  NgAsDirective,
  NgAsPipe,
  NgIsAliasPipe,
  NgIsPipe,
  asType,
  ngAs,
} from 'ng-as';

interface Item {
  name: string;
}
interface Row {
  $implicit: Item;
  index: number;
}
interface Animal {
  kind: 'cat' | 'dog';
}
interface Cat extends Animal {
  kind: 'cat';
  meow: string;
}

const isCat = (animal: Animal): animal is Cat => animal.kind === 'cat';

@Component({
  selector: 'app-type-errors',
  standalone: true,
  imports: [NgAsDirective, NgAsContextDirective, NgAsPipe, NgAsAliasPipe, NgIsPipe, NgIsAliasPipe],
  template: `
    <ng-template [ngAs]="Item" let-item>{{ item.size }}</ng-template> <!-- expect-error -->
    <ng-container *ngAs="Item as item">{{ item.name.toFixed() }}</ng-container> <!-- expect-error -->
    <ng-template [ngAsContext]="Row" let-i="index">{{ i.length }}</ng-template> <!-- expect-error -->
    <ng-template [ngAsContext]="Row" let-item>{{ item.size }}</ng-template> <!-- expect-error -->
    {{ (raw | as: Item).size }} <!-- expect-error -->
    {{ (raw | ngAs: Item).size }} <!-- expect-error -->
    {{ $ngAs(raw, Item).size }} <!-- expect-error -->
    {{ (animal | is: isCat).meow }} <!-- expect-error -->
    {{ (animal | ngIs: isCat)?.bark }} <!-- expect-error -->
  `,
})
export class TypeErrorsComponent {
  protected readonly Item = asType<Item>();
  protected readonly Row = asType<Row>();
  protected readonly $ngAs = ngAs;
  protected readonly isCat = isCat;
  raw: unknown = { name: 'a' };
  animal: Animal = { kind: 'dog' };
}
