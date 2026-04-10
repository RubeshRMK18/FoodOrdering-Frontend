import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthServices } from './auth-services';

export const authGuardGuard: CanActivateFn = (route, state) => {


  const auth = inject(AuthServices);
  const router = inject(Router);

  if (!auth.IsLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }
  
  return true;
};
