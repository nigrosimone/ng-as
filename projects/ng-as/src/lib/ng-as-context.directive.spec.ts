import { Component } from '@angular/core';
import { NgTemplateOutlet } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { NgAsContextDirective } from './ng-as-context.directive';
import { NgAsModule } from './ng-as.module';

interface Test {
  x: boolean;
}

interface Ctx {
  $implicit: Test;
  index: number;
}

describe('NgAsContextDirective', () => {
  it('types every context variable, not only $implicit', () => {
    @Component({
      template: `<ng-container
          *ngTemplateOutlet="tpl; context: { $implicit: test, index: 7 }"
        ></ng-container>
        <ng-template #tpl [ngAsContext]="Ctx" let-test let-i="index"
          ><div>{{ test.x }}-{{ i.toFixed(1) }}</div></ng-template
        >`,
      imports: [NgAsContextDirective, NgTemplateOutlet],
    })
    class TestComponent {
      public Ctx!: Ctx;
      test: Test = { x: true };
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toBe('true-7.0');
  });

  it('is exported by the module', () => {
    @Component({
      template: `<ng-container
          *ngTemplateOutlet="tpl; context: { $implicit: test, index: 1 }"
        ></ng-container>
        <ng-template #tpl [ngAsContext]="Ctx" let-test let-i="index"
          ><div>{{ test.x }}{{ i }}</div></ng-template
        >`,
      imports: [NgAsModule, NgTemplateOutlet],
    })
    class TestComponent {
      public Ctx!: Ctx;
      test: Test = { x: false };
    }

    const fixture = TestBed.createComponent(TestComponent);
    fixture.detectChanges();
    expect(fixture.nativeElement.textContent).toBe('false1');
  });

  it('narrows the context to the given type', () => {
    expectTypeOf(NgAsContextDirective.ngTemplateContextGuard<Ctx>)
      .parameter(1)
      .toBeUnknown();
    const ctx: unknown = { $implicit: { x: true }, index: 1 };
    if (NgAsContextDirective.ngTemplateContextGuard<Ctx>(null as never, ctx)) {
      expectTypeOf(ctx).toEqualTypeOf<Ctx>();
      expectTypeOf(ctx.index).toEqualTypeOf<number>();
    }
  });
});
