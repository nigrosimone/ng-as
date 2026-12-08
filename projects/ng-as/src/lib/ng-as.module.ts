import { NgModule } from '@angular/core';
import { NgAsContextDirective } from './ng-as-context.directive';
import { NgAsDirective } from './ng-as.directive';
import { NgAsAliasPipe, NgAsPipe } from './ng-as.pipe';

@NgModule({
  imports: [NgAsDirective, NgAsContextDirective, NgAsPipe, NgAsAliasPipe],
  exports: [NgAsDirective, NgAsContextDirective, NgAsPipe, NgAsAliasPipe],
})
export class NgAsModule {}
