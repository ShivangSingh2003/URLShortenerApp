import { ComponentFixture, TestBed } from '@angular/core/testing';
import { HttpErrorResponse } from '@angular/common/http';
import { Subject } from 'rxjs';
import { ICreateShortUrlRequest } from '../../../core/models/CreateShortUrlRequest';
import { ICreateShortUrlResponse } from '../../../core/models/CreateShortUrlResponse';
import { UrlApi } from '../../../core/services/url-service/url-api';
import { ShortenPage } from './shorten-page';

describe('ShortenPage', () => {
  let component: ShortenPage;
  let fixture: ComponentFixture<ShortenPage>;
  let response: Subject<ICreateShortUrlResponse>;
  let receivedRequest: ICreateShortUrlRequest | undefined;

  beforeEach(async () => {
    response = new Subject<ICreateShortUrlResponse>();
    receivedRequest = undefined;
    await TestBed.configureTestingModule({
      imports: [ShortenPage],
      providers: [{
        provide: UrlApi,
        useValue: {
          getShortUrl: (request: ICreateShortUrlRequest) => {
            receivedRequest = request;
            return response.asObservable();
          },
        },
      }],
    }).compileComponents();

    fixture = TestBed.createComponent(ShortenPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('clears prior state, sends the URL, and resets loading on success', () => {
    const longUrl = 'https://example.com/long/path';
    const shortUrlResponse: ICreateShortUrlResponse = {
      longUrl,
      shortUrl: 'https://sho.rt/abc123',
      createdAt: '2026-12-22T00:00:00.000Z',
    };
    component.result.set(shortUrlResponse);
    component.error.set('Old error');

    component.shortenUrl(longUrl);

    expect(receivedRequest).toEqual({ longUrl });
    expect(component.result()).toBeNull();
    expect(component.error()).toBeNull();
    expect(component.loading()).toBe(true);

    response.next(shortUrlResponse);
    response.complete();
    fixture.detectChanges();

    expect(component.result()).toEqual(shortUrlResponse);
    expect(component.loading()).toBe(false);
    expect(fixture.nativeElement.querySelector('.result-url')?.textContent).toContain(shortUrlResponse.shortUrl);
  });

  it('shows the plain-text API message for HTTP 400 and resets loading', () => {
    component.shortenUrl('https://example.com');
    response.error(new Error('Unable to get short URL (HTTP 400).', {
      cause: new HttpErrorResponse({ status: 400, error: 'Invalid URL format.' }),
    }));
    fixture.detectChanges();

    expect(component.error()).toBe('Invalid URL format.');
    expect(component.loading()).toBe(false);
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain('Invalid URL format.');
  });

  it('clears the API error when the URL is edited and keeps current validation', () => {
    const input: HTMLInputElement = fixture.nativeElement.querySelector('#long-url');
    input.value = 'https://example.com';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );

    response.error(new Error('Unable to get short URL (HTTP 400).', {
      cause: new HttpErrorResponse({ status: 400, error: 'Invalid URL format.' }),
    }));
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelectorAll('[role="alert"]').length).toBe(1);

    input.value = '';
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();

    expect(component.error()).toBeNull();
    expect(fixture.nativeElement.querySelector('app-error-alert')).toBeNull();
    expect(fixture.nativeElement.querySelectorAll('[role="alert"]').length).toBe(1);
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain('Enter a long URL.');
  });

  it('uses a generic message for network and server errors', () => {
    for (const status of [0, 500]) {
      response = new Subject<ICreateShortUrlResponse>();
      component.shortenUrl('https://example.com');
      response.error(new Error('HTTP request failed', {
        cause: new HttpErrorResponse({ status, error: 'internal details' }),
      }));
      fixture.detectChanges();

      expect(component.error()).toBe('We could not shorten that URL. Please try again.');
      expect(component.loading()).toBe(false);
    }
  });
});
