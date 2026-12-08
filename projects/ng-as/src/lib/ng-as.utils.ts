/**
 * @description
 *
 * `ngAs()` is the plain function flavour of the `as` pipe: it casts a template
 * variable without importing anything into the component's `imports`.
 *
 * @usageNotes
 *
 * ### Usage
 *
 * ```ts
 * public readonly $ngAs = ngAs;
 * ```
 *
 * ```html
 * <ng-container *ngTemplateOutlet="testTemplate; context: {$implicit: test}"></ng-container>
 * <ng-template #testTemplate let-test><div>{{$ngAs(test, Test).x}}</div></ng-template>
 * ```
 */
export const ngAs = <T>(input: unknown, _baseItem: T | undefined): T => input as T;

/**
 * @description
 *
 * `asType<T>()` publishes a type into the template without a fake `!` property.
 * It returns `undefined` at runtime: only its type is used, as the witness of
 * the `as` pipe, the `ngAs()` function, `[ngAs]` or `[ngAsContext]`.
 *
 * @usageNotes
 *
 * ### Usage
 *
 * ```ts
 * protected readonly Test = asType<Test>();
 * ```
 *
 * ```html
 * <ng-template #testTemplate let-test><div>{{(test | as:Test).x}}</div></ng-template>
 * ```
 */
export const asType = <T>(): T => undefined as T;
