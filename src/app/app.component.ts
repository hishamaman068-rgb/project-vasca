import { Component } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'ecommerce';
    showLayout=true;

  constructor(private router: Router) {
    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        const url = event.urlAfterRedirects;
        const isAuth = url.includes('/auth/login') || url.includes('/auth/signup');
        const isAdmin = url.startsWith('/admin');
        this.showLayout = !isAuth && !isAdmin;
      }
    });
  }
}
