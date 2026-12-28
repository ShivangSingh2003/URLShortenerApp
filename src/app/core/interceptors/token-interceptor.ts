import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthApi } from '../services/auth-service/auth-api';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('jwtToken');

  const httpReqClone = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });

  if(inject(AuthApi).isLoggedIn())
    return next(httpReqClone);
  else
    return next(req);
};
