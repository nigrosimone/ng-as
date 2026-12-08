import { NgModule } from '@angular/core';
import { NgAsContextDirective } from './ng-as-context.directive';
import { NgAsDirective } from './ng-as.directive';
import { NgAsAliasPipe, NgAsPipe } from './ng-as.pipe';
import { NgIsAliasPipe, NgIsPipe } from './ng-is.pipe';

@NgModule({
  imports: [NgAsDirective, NgAsContextDirective, NgAsPipe, NgAsAliasPipe, NgIsPipe, NgIsAliasPipe],
  exports: [NgAsDirective, NgAsContextDirective, NgAsPipe, NgAsAliasPipe, NgIsPipe, NgIsAliasPipe],
})
export class NgAsModule {}
