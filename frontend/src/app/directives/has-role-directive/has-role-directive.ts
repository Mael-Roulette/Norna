import { Directive, TemplateRef, ViewContainerRef, effect, inject, input } from '@angular/core';
import { spaceRole } from '../../constants/roles';
import { SpaceService } from '../../service/space/space.service';

@Directive({
  selector: '[appHasRole]',
})
export class HasRoleDirective {
  private readonly templateRef = inject(TemplateRef<unknown>);
  private readonly viewContainer = inject(ViewContainerRef);
  private readonly spaceService = inject(SpaceService);

  readonly appHasRole = input.required<spaceRole | spaceRole[]>();

  private hasView = false;

  constructor() {
    effect(() => {
      const required = this.appHasRole();
      const allowed = Array.isArray(required) ? required : [required];
      const role = this.spaceService.currentRole();

      const canView = role !== undefined && allowed.includes(role);

      if (canView && !this.hasView) {
        this.viewContainer.createEmbeddedView(this.templateRef);
        this.hasView = true;
      } else if (!canView && this.hasView) {
        this.viewContainer.clear();
        this.hasView = false;
      }
    });
  }
}