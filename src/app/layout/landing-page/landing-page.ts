import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthApi } from '../../core/services/auth-service/auth-api';

@Component({
  imports: [RouterLink],
  selector: 'app-landing-page',
  styleUrl: './landing-page.css',
  templateUrl: './landing-page.html',
})
export class LandingPage {
  readonly isLoggedIn = inject(AuthApi).isLoggedIn;
}
