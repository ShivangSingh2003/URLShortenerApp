import { Component, signal } from '@angular/core';
import { UrlApi } from '../../../core/services/url-api';
import { ICreateShortUrlResponse } from '../../../core/models/CreateShortUrlResponse';
import { ICreateShortUrlRequest } from '../../../core/models/CreateShortUrlRequest';


@Component({
  imports: [],
  selector: 'app-shorten-form',
  styleUrl: './shorten-form.css',
  templateUrl: './shorten-form.html',
})
export class ShortenForm {
  shortenUrlRequest : ICreateShortUrlRequest | null = null;
  constructor(private _urlApiService: UrlApi) {
  }


  shortenUrlResponse = signal<ICreateShortUrlResponse | null>(null);

  shortenUrl(longUrl: string) {
    this.shortenUrlRequest = { longUrl: longUrl };
    this._urlApiService.getShortUrl(this.shortenUrlRequest).subscribe({
      next: (response: ICreateShortUrlResponse) => {
        this.shortenUrlResponse.set(response);
        console.log('Short URL:', response);
      },
      error: (error: unknown) => {
        console.error('Error getting short URL:', error);
      }
    });
  }
}
