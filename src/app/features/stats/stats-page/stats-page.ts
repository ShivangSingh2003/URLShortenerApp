import { ChangeDetectorRef, Component, inject } from '@angular/core';
import { UrlApi } from '../../../core/services/url-api';
import { ActivatedRoute } from '@angular/router';
import { IUrlAnalyticsResponse } from '../../../core/models/UrlAnalyticsResponse';
import { StatsSummary } from '../stats-summary/stats-summary';
import { ReferrerList } from '../referrer-list/referrer-list';
import { ClicksByDay } from '../clicks-by-day/clicks-by-day';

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

  ngOnInit() {
    this.shortCode = this._router.snapshot.paramMap.get('shortCode');
    this.getUrlAnalytics(this.shortCode!);
  }

  getUrlAnalytics(val : string) {
    this._urlService.getUrlAnalytics(val).subscribe({
      next: (urlAnalytics) => {
        this.urlAnalytics = urlAnalytics;
        this._changeDetectorRef.markForCheck();
        console.log('URL analytics fetched successfully:', urlAnalytics);
      },
      error: (error) => {
        console.error('Error fetching URL analytics:', error);
      }
    })
  }
}
