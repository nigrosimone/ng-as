/**
 * Compiled by check-min-angular.mjs with `ngc` of the oldest supported Angular, under
 * `strictTemplates`: it must compile cleanly. Use every public API here, with each syntax.
 */
import { Component } from '@angular/core';
import {
  NgAsAliasPipe,
  NgAsContextDirective,
  NgAsDirective,
  NgAsModule,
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
  selector: 'app-root',
  standalone: true,
  imports: [NgAsDirective, NgAsContextDirective, NgAsPipe, NgAsAliasPipe, NgIsPipe, NgIsAliasPipe],
  template: `
    <ng-template [ngAs]="Item" let-item>{{ item.name.length }}</ng-template>
    <ng-template [ngAs]="Item" let-item="ngAs">{{ item.name.length }}</ng-template>
    <ng-container *ngAs="Item; let item">{{ item.name.length }}</ng-container>
    <ng-container *ngAs="Item as item">{{ item.name.length }}</ng-container>
    <ng-template [ngAsContext]="Row" let-r let-i="index">{{ r.name + i.toFixed() }}</ng-template>
    {{ (raw | as: Item).name.length }}
    {{ (raw | ngAs: Item).name.length }}
    {{ $ngAs(raw, Item).name.length }}
    {{ (animal | is: isCat)?.meow?.length }}
    {{ (animal | ngIs: isCat)?.meow?.length }}
  `,
})
export class AppComponent {
  protected readonly Item = asType<Item>();
  protected readonly Row = asType<Row>();
  protected readonly $ngAs = ngAs;
  protected readonly isCat = isCat;
  raw: unknown = { name: 'a' };
  animal: Animal = { kind: 'cat', meow: 'meow' } as Cat;
}

@Component({
  selector: 'app-module',
  standalone: true,
  imports: [NgAsModule],
  template: `
    <ng-template [ngAs]="Item" let-item>{{ item.name }}</ng-template>
    <ng-template [ngAsContext]="Row" let-i="index">{{ i.toFixed() }}</ng-template>
    {{ (raw | as: Item).name }} {{ (raw | ngAs: Item).name }} {{ (animal | is: isCat)?.meow }}
    {{ (animal | ngIs: isCat)?.meow }}
  `,
})
export class ModuleComponent {
  protected readonly Item = asType<Item>();
  protected readonly Row = asType<Row>();
  protected readonly isCat = isCat;
  raw: unknown = { name: 'a' };
  animal: Animal = { kind: 'dog' };
}
