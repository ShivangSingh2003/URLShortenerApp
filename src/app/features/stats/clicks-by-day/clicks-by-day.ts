import { Component, input } from '@angular/core';
import { IDateAnalytics } from '../../../core/models/DateAnalytics';

@Component({
  imports: [],
  selector: 'app-clicks-by-day',
  styleUrl: './clicks-by-day.css',
  templateUrl: './clicks-by-day.html',
})
export class ClicksByDay {
  dateAnalytics = input<IDateAnalytics[]>();
}
