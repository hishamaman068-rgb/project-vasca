import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';

export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);
  
  const isLoggedIn = localStorage.getItem('isLoggedIn') === 'true';
  const userData = localStorage.getItem('currentUser');
  const user = userData ? JSON.parse(userData) : null;

  if (isLoggedIn && user && user.role === 'admin') {
    return true;
  }

  if (!isLoggedIn) {
    router.navigate(['/auth/login']);
  } else {
    router.navigate(['/']);
  }
  
  return false;
};
