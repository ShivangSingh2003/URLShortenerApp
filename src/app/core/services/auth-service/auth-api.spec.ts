import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { AuthApi } from './auth-api';

describe('AuthApi', () => {
  let service: AuthApi;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    localStorage.removeItem('jwtToken');
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(AuthApi);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
    localStorage.removeItem('jwtToken');
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should reflect login and logout immediately', () => {
    expect(service.isLoggedIn()).toBe(false);

    service.Login({ emailId: 'user@example.com', password: 'password' }).subscribe();
    httpTestingController.expectOne((request) => request.url.endsWith('/api/auth/login')).flush({
      token: 'test-token',
      tokenExpiry: '2026-12-29T00:00:00Z',
    });

    expect(service.isLoggedIn()).toBe(true);
    expect(localStorage.getItem('jwtToken')).toBe('test-token');

    service.Logout();

    expect(service.isLoggedIn()).toBe(false);
    expect(localStorage.getItem('jwtToken')).toBeNull();
  });
});
