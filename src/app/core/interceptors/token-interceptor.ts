import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthApi } from '../services/auth-service/auth-api';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const router = inject(Router);
  const authApi = inject(AuthApi);
  const token = localStorage.getItem('jwtToken');

  if (!token || req.url.includes('/api/auth/')) {
    return next(req);
  }

  const httpReqClone = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  return next(httpReqClone).pipe(
    catchError((error: unknown) => {
      const isTokenExpired = error instanceof HttpErrorResponse && error.status === 401;
      if(isTokenExpired && localStorage.getItem('jwtToken') === token){
        authApi.Logout();
        alert('Your session has expired. Please log in again.');
        router.navigateByUrl('/login');
      }
      return throwError(() => error);
    })
  );
  
};
