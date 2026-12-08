import { Component, signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { NgAsModule } from './ng-as.module';
import { NgIsAliasPipe, NgIsPipe } from './ng-is.pipe';

interface Cat {
  kind: 'cat';
  meow: string;
}

interface Dog {
  kind: 'dog';
  bark: string;
}

type Animal = Cat | Dog;

const isCat = (a: Animal): a is Cat => a.kind === 'cat';

describe('NgIsPipe', () => {
  const pipe = new NgIsPipe();
  const cat: Animal = { kind: 'cat', meow: 'meow' };
  const dog: Animal = { kind: 'dog', bark: 'woof' };

  it('returns the value when the guard passes, null otherwise', () => {
    expect(pipe.transform(cat, isCat)).toBe(cat);
    expect(pipe.transform(dog, isCat)).toBeNull();
  });

  it('narrows the result to the guarded type', () => {
    expectTypeOf(pipe.transform(cat as Animal, isCat)).toEqualTypeOf<Cat | null>();
    expectTypeOf(new NgIsAliasPipe().transform(cat as Animal, isCat)).toEqualTypeOf<Cat | null>();
  });

  it('narrows a template variable with @if', () => {
    @Component({
      template: `@if (animal() | is: isCat; as c) {
          {{ c.meow }}
        } @else {
          no cat
        }`,
      imports: [NgIsPipe],
    })
    class TestComponent {
      readonly animal = signal<Animal>(cat);
      readonly isCat = isCat;
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent.trim()).toBe('meow');

    fixture.componentInstance.animal.set(dog);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent.trim()).toBe('no cat');
  });

  it('is exported by the module, also as ngIs', () => {
    @Component({
      template: `@if (animal | ngIs: isCat; as c) {
        {{ c.meow }}
      }`,
      imports: [NgAsModule],
    })
    class TestComponent {
      readonly animal: Animal = cat;
      readonly isCat = isCat;
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent.trim()).toBe('meow');
  });
});
