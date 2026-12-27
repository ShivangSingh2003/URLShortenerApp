import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ISignUpRequest } from '../../../core/models/SignUpRequest';
import { AuthApi } from '../../../core/services/auth-service/auth-api';
import { Router, RouterLink } from '@angular/router';
import { HttpErrorResponse } from '@angular/common/http';
import { ErrorAlert } from '../../../shared/components/error-alert/error-alert';

@Component({
  imports: [ReactiveFormsModule, ErrorAlert, RouterLink],
  selector: 'app-register-page',
  styleUrl: './register-page.css',
  templateUrl: './register-page.html',
})
export class RegisterPage {

  private formBuilder = inject(FormBuilder);
  private readonly _authApi = inject(AuthApi);
  private readonly _router = inject(Router);

  readonly error = signal<string | null>(null);
  
  registerForm = this.formBuilder.group({
    email: ['', Validators.required],
    password: ['', Validators.required]
  });
  

  onSubmit() : void {
    const registrationData : ISignUpRequest = {
      emailId : this.registerForm.value.email!,
      password : this.registerForm.value.password!
    };
    
    this._authApi.RegisterUser(registrationData).subscribe({
      next : (response) => {
        alert('Registration was successful');
        this._router.navigate(['/login']);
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

    if (httpError?.status === 400 || httpError?.status === 409) {
      const response = this.parseErrorResponse(httpError.error);
      if (typeof response === 'string' && response.trim()) {
        return response.trim();
      }

      const validationMessage = this.getValidationMessage(response);
      if (validationMessage) {
        return validationMessage;
      }
    }

    return 'Registration Failed. Please try again.';
  }

  private parseErrorResponse(response: unknown): unknown {
    if (typeof response !== 'string') {
      return response;
    }

    try {
      return JSON.parse(response) as unknown;
    } catch {
      return response;
    }
  }

  private getValidationMessage(response: unknown): string | null {
    if (typeof response !== 'object' || response === null || !('errors' in response)) {
      return null;
    }

    const errors = response.errors;
    if (typeof errors !== 'object' || errors === null || Array.isArray(errors)) {
      return null;
    }

    for (const messages of Object.values(errors)) {
      if (!Array.isArray(messages)) {
        continue;
      }

      const message = messages.find((value): value is string => typeof value === 'string' && !!value.trim());
      if (message) {
        return message.trim();
      }
    }

    return null;
  }
}
