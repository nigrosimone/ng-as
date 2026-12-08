import { NgTemplateOutlet } from '@angular/common';
import { ChangeDetectionStrategy, Component } from '@angular/core';
import { ngAs, NgAsContextDirective, NgAsDirective, NgAsPipe } from 'ng-as';

// your interface, but also work with any typescript type (class, type, etc.)
interface Person {
  name: string;
}

// the type of the whole template context
interface PersonContext {
  $implicit: Person;
  index: number;
}

@Component({
  selector: 'app-root',
  template: `
    <ng-container *ngTemplateOutlet="pipeTemplate; context: { $implicit: person }"></ng-container>
    <ng-container *ngTemplateOutlet="methodTemplate; context: { $implicit: person }"></ng-container>
    <ng-container
      *ngTemplateOutlet="directiveTemplate; context: { $implicit: person }"
    ></ng-container>
    <ng-container
      *ngTemplateOutlet="contextTemplate; context: { $implicit: person, index: 1 }"
    ></ng-container>
    <ng-container *ngTemplateOutlet="noCastTemplate; context: { $implicit: person }"></ng-container>

    <ng-template #pipeTemplate let-person>
      <p>Hello {{ (person | as: Person).name }}!</p>
    </ng-template>

    <ng-template #methodTemplate let-person>
      <p>Hello {{ $ngAs(person, Person).name }}!</p>
    </ng-template>

    <ng-template #directiveTemplate [ngAs]="Person" let-person>
      <p>Hello {{ person.name }}!</p>
    </ng-template>

    <ng-template #contextTemplate [ngAsContext]="PersonContext" let-person let-i="index">
      <p>{{ i }}. Hello {{ person.name }}!</p>
    </ng-template>

    <ng-template #noCastTemplate let-person>
      <p>Hello {{ person.name }}!</p>
    </ng-template>
  `,
  imports: [NgTemplateOutlet, NgAsDirective, NgAsContextDirective, NgAsPipe],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AppComponent {
  // NOTE: If you have "strictPropertyInitialization" enabled,
  // you will need to add a non-null assertion (!)
  public Person!: Person; // publish your interface into html template
  public PersonContext!: PersonContext; // publish the context type into html template

  person: Person = { name: 'Simone' }; // the unknown data type

  public readonly $ngAs = ngAs;
}
