import { Directive, Input } from '@angular/core';

/**
 * @description
 *
 * The `ngAsContext` directive types the whole context of an `ng-template`, not only
 * `$implicit`: every `let-x="key"` gets the type of `key` in the given context type.
 *
 * @usageNotes
 *
 * ### Usage
 *
 * ```html
 * <ng-container *ngTemplateOutlet="tpl; context: { $implicit: test, index: 1 }"></ng-container>
 * <ng-template #tpl [ngAsContext]="Ctx" let-test let-i="index"><div>{{test.x}} {{i}}</div></ng-template>
 * ```
 */
@Directive({ selector: '[ngAsContext]', standalone: true })
export class NgAsContextDirective<T extends object> {
  /**
   * @description
   *
   * The type of the template context, published by the component as a typed property.
   */
  @Input({ required: true }) ngAsContext!: T;

  /**
   * Asserts that the template context is `T`, so the type checker types every `let-` variable.
   *
   * @see https://angular.dev/guide/directives/structural-directives#typing-the-directives-context
   */
  static ngTemplateContextGuard<T extends object>(
    _dir: NgAsContextDirective<T>,
    _ctx: unknown,
  ): _ctx is T {
    return true;
  }
}
