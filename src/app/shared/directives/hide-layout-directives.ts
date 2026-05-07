// import { Directive, TemplateRef, ViewContainerRef } from '@angular/core';
// import { Router, NavigationEnd } from '@angular/router';
// import { filter } from 'rxjs/operators';

// @Directive({
//   selector: '[appHideLayout]'
// })
// export class HideLayoutDirective {

//   private excludedRoutes = [
//     '/auth',
//     '/admin'
//   ];

//   constructor(
//     private templateRef: TemplateRef<any>,
//     private viewContainer: ViewContainerRef,
//     private router: Router
//   ) {

//     // 🔥 RUN ON INITIAL LOAD
//     this.updateView(this.router.url);

//     // 🔥 RUN ON ROUTE CHANGE
//     this.router.events.pipe(
//       filter(event => event instanceof NavigationEnd)
//     ).subscribe((event: any) => {
//       this.updateView(event.urlAfterRedirects);
//     });
//   }

//   private updateView(url: string) {
//     const shouldHide = this.excludedRoutes.some(route =>
//       url.startsWith(route)
//     );

//     this.viewContainer.clear();

//     if (!shouldHide) {
//       this.viewContainer.createEmbeddedView(this.templateRef);
//     }
//   }
// }