import { Service, inject } from '@angular/core';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { ICreateShortUrlRequest } from '../../models/CreateShortUrlRequest';
import { apiBaseUrl } from '../../../environment';
import { ICreateShortUrlResponse } from '../../models/CreateShortUrlResponse';
import { catchError, Observable, throwError } from 'rxjs';
import { IUrlAnalyticsResponse } from '../../models/UrlAnalyticsResponse';
import { IUserUrlsResponse } from '../../models/UserUrlsResponse';

@Service()
export class UrlApi {
    private http = inject(HttpClient);

    public getShortUrl(createShortUrlRequest: ICreateShortUrlRequest) : Observable<ICreateShortUrlResponse> {
        return this.http.post<ICreateShortUrlResponse>(`${apiBaseUrl}/api/urls`, createShortUrlRequest).pipe(
            catchError((error: unknown) => this.handleGetShortUrlError(error))
        );
    }

    public getUrlAnalytics(shortUrl: string) : Observable<IUrlAnalyticsResponse> {
        return this.http.get<IUrlAnalyticsResponse>(`${apiBaseUrl}/api/${shortUrl}/analytics`).pipe(
            catchError((error: unknown) => this.handleGetUrlAnalyticsError(error))
        );
    }

    public getUserUrls() : Observable<IUserUrlsResponse> {
        return this.http.get<IUserUrlsResponse>(`${apiBaseUrl}/api/users/me/urls`).pipe(
            catchError((error: unknown) => this.getUserUrlsError(error))
        );
    }

    private handleGetShortUrlError(error: unknown): Observable<never> {
        if (error instanceof HttpErrorResponse) {
            const message = error.status === 0
                ? 'Unable to connect to the server. Check your connection and try again.'
                : `Unable to get short URL (HTTP ${error.status}).`;

            return throwError(() => new Error(message, { cause: error }));
        }

        return throwError(() => error);
    }

    private handleGetUrlAnalyticsError(error: unknown): Observable<never> {
        if (error instanceof HttpErrorResponse) {
            const message = error.status === 0
                ? 'Unable to connect to the server. Check your connection and try again.'
                : `Unable to get URL analytics (HTTP ${error.status}).`;

            return throwError(() => new Error(message, { cause: error }));
        }

        return throwError(() => error);
    }

    private getUserUrlsError(error: unknown): Observable<never> {
        if (error instanceof HttpErrorResponse) {
            const message = error.status === 0
                ? 'Unable to connect to the server. Check your connection and try again.'
                : `Unable to get your URLs (HTTP ${error.status}).`;
        
            return throwError(() => new Error(message, { cause: error}));
        }

        return throwError(() => error);
    }
}
