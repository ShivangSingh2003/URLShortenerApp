import { ComponentFixture, TestBed } from '@angular/core/testing';
import { signal } from '@angular/core';
import { provideRouter } from '@angular/router';
import { AuthApi } from '../../core/services/auth-service/auth-api';
import { LandingPage } from './landing-page';

describe('LandingPage', () => {
  let component: LandingPage;
  let fixture: ComponentFixture<LandingPage>;
  const loggedIn = signal(false);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LandingPage],
      providers: [
        provideRouter([]),
        { provide: AuthApi, useValue: { isLoggedIn: loggedIn.asReadonly() } },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(LandingPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the sign-up call to action only when signed out', async () => {
    loggedIn.set(false);
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('.signup-cta')).not.toBeNull();

    loggedIn.set(true);
    fixture.detectChanges();
    await fixture.whenStable();
    expect(fixture.nativeElement.querySelector('.signup-cta')).toBeNull();
  });
});
