import { Component, inject } from '@angular/core';
import { AuthApi } from '../../core/services/auth-service/auth-api';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';

@Component({
  imports: [RouterLink, RouterLinkActive],
  selector: 'app-navbar',
  styleUrl: './navbar.css',
  templateUrl: './navbar.html',
})
export class Navbar {
  private readonly _authApi = inject(AuthApi);
  private readonly _router = inject(Router);
  private readonly isLoggedIn = this._authApi.isLoggedIn;

  onLogout(){
    this._authApi.Logout();
    this._router.navigate(['']);
  }
  
}
