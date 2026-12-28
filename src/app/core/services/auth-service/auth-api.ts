import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { computed, inject, Service, signal } from '@angular/core';
import { catchError, Observable, tap, throwError } from 'rxjs';
import { apiBaseUrl } from '../../../environment';
import { ISignUpRequest } from '../../models/SignUpRequest';
import { ILoginRequest } from '../../models/LoginRequest';
import { ILoginResponse } from '../../models/LoginResponse';

@Service()
export class AuthApi {
    private readonly http = inject(HttpClient)
    private readonly token = signal<string | null>(localStorage.getItem('jwtToken'));
    readonly isLoggedIn = computed(() => Boolean(this.token()));

    public RegisterUser(signUpRequest : ISignUpRequest) : Observable<any> {
        return this.http.post<any>(`${apiBaseUrl}/api/auth/register`, signUpRequest, { responseType: 'text' }).pipe(catchError((error : unknown) => this.handleRegisterUserError(error)))
    }

    public Login(loginRequest : ILoginRequest) : Observable<ILoginResponse> {
        return this.http.post<ILoginResponse>(`${apiBaseUrl}/api/auth/login`, loginRequest).pipe(
            tap({
                next: (response) => {
                    this.token.set(response.token);
                    localStorage.setItem('jwtToken', response.token);
                }
            }),
            catchError((error : unknown) => this.handleLoginError(error))
        )
    }

    public Logout(){
        this.token.set(null);
        localStorage.removeItem('jwtToken');
    }

    private handleRegisterUserError(error: unknown): Observable<never> {
        if (error instanceof HttpErrorResponse) {
            const message = error.status === 0
                ? 'Unable to connect to the server. Check your connection and try again.'
                : `Unable to register user (HTTP ${error.status}).`;

            return throwError(() => new Error(message, { cause: error }));
        }

        return throwError(() => error);
    }

    private handleLoginError(error: unknown): Observable<never> {
        if (error instanceof HttpErrorResponse) {
            const message = error.status === 0
                ? 'Unable to connect to the server. Check your connection and try again.'
                : `Unable to login (HTTP ${error.status}).`;

            return throwError(() => new Error(message, { cause: error }));
        }

        return throwError(() => error);
    }
}
