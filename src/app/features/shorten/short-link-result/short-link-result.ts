import { Component, input } from '@angular/core';
import { ICreateShortUrlResponse } from '../../../core/models/CreateShortUrlResponse';
import { CopyButton } from '../../../shared/components/copy-button/copy-button';

@Component({
  imports: [CopyButton],
  selector: 'app-short-link-result',
  styleUrl: './short-link-result.css',
  templateUrl: './short-link-result.html',
})
export class ShortLinkResult {
  readonly response = input.required<ICreateShortUrlResponse>();
}
