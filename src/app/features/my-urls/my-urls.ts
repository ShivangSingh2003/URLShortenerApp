import { Component, inject, OnInit, signal } from '@angular/core';
import { UrlApi } from '../../core/services/url-service/url-api';
import { AuthApi } from '../../core/services/auth-service/auth-api';
import { IUserUrlsResponse } from '../../core/models/UserUrlsResponse';
import { HttpErrorResponse } from '@angular/common/http';
import { DatePipe } from '@angular/common';
import { IUrlInfo } from '../../core/models/UrlInfo';
import { ErrorAlert } from '../../shared/components/error-alert/error-alert';
import { RouterLink } from '@angular/router';

@Component({
  imports: [DatePipe, ErrorAlert, RouterLink],
  selector: 'app-my-urls',
  styleUrl: './my-urls.css',
  templateUrl: './my-urls.html',
})
export class MyUrls implements OnInit {
  private readonly _urlApi = inject(UrlApi);
  private readonly _authApi = inject(AuthApi);
  readonly isLoggedIn = this._authApi.isLoggedIn;

  userUrlResponse : IUserUrlsResponse | null = null;
  userOwnedUrls = signal<IUrlInfo[] | null>(null);
  error = signal<string | null>(null);

  ngOnInit(){
    this.getUserOwnedUrls();
  }
  private getUserOwnedUrls(): void {
    this._urlApi.getUserUrls().subscribe({
      next: (response: IUserUrlsResponse) => {
        this.userUrlResponse =  response;
        this.userOwnedUrls.set(this.userUrlResponse.userOwnedUrls);
      },
      error: (error: unknown) => {
        this.error.set(this.getErrorMessage(error))
      }
    })
  }
  private getErrorMessage(error: unknown): string {
    const httpError = error instanceof HttpErrorResponse
      ? error
      : error instanceof Error && error.cause instanceof HttpErrorResponse
        ? error.cause
        : null;

    if (httpError?.status === 401) {
      return 'You need to be logged in to view your URLs.';
    }

    return 'We could not fetch your URLs.';
  }
}
