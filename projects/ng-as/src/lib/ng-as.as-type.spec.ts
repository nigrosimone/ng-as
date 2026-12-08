import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { NgAsContextDirective } from './ng-as-context.directive';
import { NgAsDirective } from './ng-as.directive';
import { NgAsPipe } from './ng-as.pipe';
import { asType, ngAs } from './ng-as.utils';

interface Test {
  x: boolean;
}

interface Ctx {
  $implicit: Test;
  index: number;
}

describe('asType()', () => {
  it('returns undefined: only its type matters', () => {
    expect(asType<Test>()).toBeUndefined();
  });

  it('has the requested type, so it works as a witness', () => {
    expectTypeOf(asType<Test>()).toEqualTypeOf<Test>();
    expectTypeOf(ngAs({}, asType<Test>())).toEqualTypeOf<Test>();
  });

  it('works with the pipe, the function and both directives', () => {
    @Component({
      template: `<ng-container *ngTemplateOutlet="pipeTpl; context: { $implicit: test }" />
        <ng-container *ngTemplateOutlet="fnTpl; context: { $implicit: test }" />
        <ng-container *ngTemplateOutlet="dirTpl; context: { $implicit: test }" />
        <ng-container *ngTemplateOutlet="ctxTpl; context: { $implicit: test, index: 1 }" />
        <ng-template #pipeTpl let-test>{{ (test | as: Test).x }}</ng-template>
        <ng-template #fnTpl let-test>{{ $ngAs(test, Test).x }}</ng-template>
        <ng-template #dirTpl [ngAs]="Test" let-test>{{ test.x }}</ng-template>
        <ng-template #ctxTpl [ngAsContext]="Ctx" let-test let-i="index"
          >{{ test.x }}{{ i }}</ng-template
        >`,
      imports: [NgTemplateOutlet, NgAsPipe, NgAsDirective, NgAsContextDirective],
    })
    class TestComponent {
      protected readonly Test = asType<Test>();
      protected readonly Ctx = asType<Ctx>();
      protected readonly $ngAs = ngAs;
      test: Test = { x: true };
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent.replace(/\s/g, '')).toBe('truetruetruetrue1');
  });
});
