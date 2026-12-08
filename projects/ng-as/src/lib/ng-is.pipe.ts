import { Pipe, PipeTransform } from '@angular/core';

/**
 * @description
 *
 * The `is` pipe narrows a value with a type guard: it returns the value typed as the
 * guarded type when the guard passes, `null` otherwise. Unlike `as`, it checks at runtime.
 *
 * @usageNotes
 *
 * ### Usage
 *
 * ```ts
 * readonly isCat = (a: Animal): a is Cat => a.kind === 'cat';
 * ```
 *
 * ```html
 * @if (animal | is: isCat; as cat) { <div>{{ cat.meow }}</div> }
 * ```
 */
@Pipe({ name: 'is', pure: true, standalone: true })
export class NgIsPipe implements PipeTransform {
  transform<T, U extends T>(value: T, guard: (value: T) => value is U): U | null {
    return guard(value) ? value : null;
  }
}

/**
 * @description
 *
 * `ngIs` is the prefixed name of the {@link NgIsPipe} `is` pipe: same behaviour, only
 * the template name differs.
 */
@Pipe({ name: 'ngIs', pure: true, standalone: true })
export class NgIsAliasPipe extends NgIsPipe implements PipeTransform {}
