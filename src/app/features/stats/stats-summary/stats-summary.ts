import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-stats-summary',
  styleUrl: './stats-summary.css',
  templateUrl: './stats-summary.html',
})
export class StatsSummary {
  shortUrl = input<string>();
  longUrl = input<string>();
  totalClicks = input<number>();
}
