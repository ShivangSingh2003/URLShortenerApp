import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthApi } from '../core/services/auth-service/auth-api';

export const authGuard: CanActivateFn = (route, state) => {
  const isLoggedIn = inject(AuthApi).isLoggedIn();
  const router = inject(Router);

  if(isLoggedIn){
    return true;
  }
  else{
    router.navigateByUrl('/login');
    return false;
  }
};
