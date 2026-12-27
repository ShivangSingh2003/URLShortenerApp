import { TestBed } from '@angular/core/testing';
import { HttpErrorResponse, provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { apiBaseUrl } from '../../../environment';
import { UrlApi } from './url-api';

describe('UrlApi', () => {
  let service: UrlApi;
  let httpTestingController: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(UrlApi);
    httpTestingController = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpTestingController.verify();
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });

  it('should rethrow HTTP failures with a readable message and original cause', () => {
    let receivedError: unknown;
    service.getShortUrl({ longUrl: 'https://example.com' }).subscribe({
      error: (error: unknown) => receivedError = error,
    });

    httpTestingController.expectOne(`${apiBaseUrl}/api/urls`).flush(
      { message: 'Server error' },
      { status: 500, statusText: 'Internal Server Error' },
    );

    expect(receivedError).toBeInstanceOf(Error);
    if (!(receivedError instanceof Error)) {
      throw new Error('Expected shortenUrl to emit an Error.');
    }
    expect(receivedError.message).toBe('Unable to shorten URL (HTTP 500).');
    expect(receivedError.cause).toBeInstanceOf(HttpErrorResponse);
  });
});
