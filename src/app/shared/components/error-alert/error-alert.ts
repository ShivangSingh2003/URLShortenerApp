import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-error-alert',
  styleUrl: './error-alert.css',
  templateUrl: './error-alert.html',
})
export class ErrorAlert {
  readonly message = input.required<string>();
}
