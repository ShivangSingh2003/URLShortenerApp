import { HttpInterceptorFn } from '@angular/common/http';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('jwtToken');

  const httpReqClone = req.clone({
    setHeaders: {
      Authorization: `Bearer ${token}`
    }
  });
  return next(httpReqClone);
};
