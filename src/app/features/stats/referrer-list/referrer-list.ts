import { Component, input } from '@angular/core';
import { IReferrerAnalytics } from '../../../core/models/ReferrerAnalytics';

@Component({
  imports: [],
  selector: 'app-referrer-list',
  styleUrl: './referrer-list.css',
  templateUrl: './referrer-list.html',
})
export class ReferrerList {
  referrersInfo = input<IReferrerAnalytics[]>();

}
 