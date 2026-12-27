import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';
import { Subject } from 'rxjs';
import { ISignUpRequest } from '../../../core/models/SignUpRequest';
import { AuthApi } from '../../../core/services/auth-service/auth-api';
import { RegisterPage } from './register-page';

describe('RegisterPage', () => {
  let component: RegisterPage;
  let fixture: ComponentFixture<RegisterPage>;
  let response: Subject<unknown>;

  beforeEach(async () => {
    response = new Subject<unknown>();
    await TestBed.configureTestingModule({
      imports: [RegisterPage],
      providers: [
        {
          provide: AuthApi,
          useValue: {
            RegisterUser: (_request: ISignUpRequest) => response.asObservable(),
          },
        },
        { provide: Router, useValue: { navigate: vi.fn() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('stores the validation message from a wrapped JSON HTTP 400 response', () => {
    component.onSubmit();
    response.error(new Error('Unable to register user (HTTP 400).', {
      cause: new HttpErrorResponse({
        status: 400,
        error: JSON.stringify({
          type: 'about:blank',
          title: 'One or more validation errors occurred.',
          status: 400,
          errors: { EmailId: ['Please enter a valid email address.'] },
        }),
      }),
    }));

    expect(component.error()).toBe('Please enter a valid email address.');
  });
});
