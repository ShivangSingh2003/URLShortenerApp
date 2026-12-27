import { HttpErrorResponse } from '@angular/common/http';
import { Component, inject, signal } from '@angular/core';
import { defer, finalize } from 'rxjs';
import { ICreateShortUrlRequest } from '../../../core/models/CreateShortUrlRequest';
import { ICreateShortUrlResponse } from '../../../core/models/CreateShortUrlResponse';
import { UrlApi } from '../../../core/services/url-service/url-api';
import { ShortLinkResult } from '../short-link-result/short-link-result';
import { ShortenForm } from '../shorten-form/shorten-form';
import { ErrorAlert } from '../../../shared/components/error-alert/error-alert';
import { LoadingSpinner } from '../../../shared/components/loading-spinner/loading-spinner';
import { Navbar } from '../../../layout/navbar/navbar';

@Component({
  imports: [Navbar, ShortenForm, ShortLinkResult, ErrorAlert, LoadingSpinner],
  selector: 'app-shorten-page',
  styleUrl: './shorten-page.css',
  templateUrl: './shorten-page.html',
})
export class ShortenPage {
  readonly loading = signal(false);
  readonly result = signal<ICreateShortUrlResponse | null>(null);
  readonly error = signal<string | null>(null);
  private readonly urlApi = inject(UrlApi);

  clearError(): void {
    this.error.set(null);
  }

  shortenUrl(longUrl: string): void {
    if (this.loading()) {
      return;
    }

    this.result.set(null);
    this.error.set(null);
    this.loading.set(true);

    const request: ICreateShortUrlRequest = { longUrl };

    defer(() => this.urlApi.getShortUrl(request))
      .pipe(finalize(() => this.loading.set(false)))
      .subscribe({
        next: (response) => this.result.set(response),
        error: (error: unknown) => this.error.set(this.getErrorMessage(error)),
      });
  }

  private getErrorMessage(error: unknown): string {
    const httpError = error instanceof HttpErrorResponse
      ? error
      : error instanceof Error && error.cause instanceof HttpErrorResponse
        ? error.cause
        : null;

    if (httpError?.status === 400 && typeof httpError.error === 'string' && httpError.error.trim()) {
      return httpError.error.trim();
    }

    return 'We could not shorten that URL. Please try again.';
  }
}
