import { ChangeDetectorRef, Component, inject, signal } from '@angular/core';
import { UrlApi } from '../../../core/services/url-service/url-api';
import { ActivatedRoute } from '@angular/router';
import { IUrlAnalyticsResponse } from '../../../core/models/UrlAnalyticsResponse';
import { StatsSummary } from '../stats-summary/stats-summary';
import { ReferrerList } from '../referrer-list/referrer-list';
import { ClicksByDay } from '../clicks-by-day/clicks-by-day';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  imports: [StatsSummary, ReferrerList, ClicksByDay],
  selector: 'app-stats-page',
  styleUrl: './stats-page.css',
  templateUrl: './stats-page.html',
})
export class StatsPage {
  private readonly _urlService = inject(UrlApi);
  private readonly _router = inject(ActivatedRoute);
  private readonly _changeDetectorRef = inject(ChangeDetectorRef);

  shortCode! : string | null;
  urlAnalytics! : IUrlAnalyticsResponse | null;
  readonly error = signal<string | null>(null);

  ngOnInit() {
    this.shortCode = this._router.snapshot.paramMap.get('shortCode');
    this.getUrlAnalytics(this.shortCode!);
  }

  getUrlAnalytics(val : string) {
    this._urlService.getUrlAnalytics(val).subscribe({
      next: (urlAnalytics) => {
        this.urlAnalytics = urlAnalytics;
        this._changeDetectorRef.markForCheck();
      },
      error: (error : unknown) => {
        console.log(error);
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
      return 'You need to be logged in to view stats.';
    }

    if(httpError?.status === 404){
      return 'No stats found for this URL';
    }

    return 'We could not fetch the analytics for that URL.';
  }
}
