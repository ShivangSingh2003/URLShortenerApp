import { ComponentFixture, TestBed } from '@angular/core/testing';
import { of } from 'rxjs';
import { UrlApi } from '../../../core/services/url-api';
import { ShortenForm } from './shorten-form';

describe('ShortenForm', () => {
  let component: ShortenForm;
  let fixture: ComponentFixture<ShortenForm>;
  const shortUrlResponse = {
    longUrl: 'https://example.com/long/path',
    shortUrl: 'https://sho.rt/abc123',
    createdAt: '2026-12-22T00:00:00.000Z',
  };

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortenForm],
      providers: [
        {
          provide: UrlApi,
          useValue: { getShortUrl: () => of(shortUrlResponse) },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(ShortenForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('shows the returned short URL after the response without another interaction', async () => {
    component.shortenUrl(shortUrlResponse.longUrl);
    await fixture.whenStable();

    const link: HTMLAnchorElement | null =
      fixture.nativeElement.querySelector('.result-url');
    expect(link?.textContent?.trim()).toBe(shortUrlResponse.shortUrl);
  });
});
