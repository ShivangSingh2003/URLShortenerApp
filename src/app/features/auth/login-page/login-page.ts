import { Component, signal } from '@angular/core';
import { AuthApi } from '../../../core/services/auth-service/auth-api';
import { inject } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormBuilder, FormsModule, Validators, ReactiveFormsModule } from '@angular/forms';
import { ILoginRequest } from '../../../core/models/LoginRequest';
import { ILoginResponse } from '../../../core/models/LoginResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorAlert } from '../../../shared/components/error-alert/error-alert';

@Component({
  imports: [FormsModule, ReactiveFormsModule, ErrorAlert, RouterLink],
  selector: 'app-login-page',
  styleUrl: './login-page.css',
  templateUrl: './login-page.html',
})
export class LoginPage {
  private readonly _formBuilder = inject(FormBuilder);
  private readonly _authApi = inject(AuthApi);
  private readonly router = inject(Router);

  private loginForm = this._formBuilder.group({
    email: ['', Validators.required],
    password: ['', Validators.required]
  });
  private error = signal<string | null>(null);

  onSubmit(): void{
    const loginData : ILoginRequest = {
      emailId: this.loginForm.value.email!,
      password: this.loginForm.value.password! 
    };
    this._authApi.Login(loginData).subscribe({
      next: (response : ILoginResponse) => {
        debugger;
        console.log(response.token);
        localStorage.setItem("jwtToken", response.token);
        this.router.navigate(['']);
      },
      error : (error : unknown) => {
        this.error.set(this.getErrorMessage(error));
      }
    })
  }

  private getErrorMessage(error: unknown): string {
    const httpError = error instanceof HttpErrorResponse
      ? error
      : error instanceof Error && error.cause instanceof HttpErrorResponse
        ? error.cause
        : null;

    if (httpError?.status === 401 && typeof httpError.error === 'string' && httpError.error.trim()) {
      return httpError.error.trim();
    }

    return 'We could not log you in. Please try again.';
  }
}
