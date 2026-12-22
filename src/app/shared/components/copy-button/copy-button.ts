import { Component, input, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-copy-button',
  styleUrl: './copy-button.css',
  templateUrl: './copy-button.html',
})
export class CopyButton {
  readonly text = input.required<string>();
  readonly copied = signal(false);
  readonly copyError = signal<string | null>(null);

  async copy(): Promise<void> {
    this.copied.set(false);
    this.copyError.set(null);

    try {
      await navigator.clipboard.writeText(this.text());
      this.copied.set(true);
    } catch (error: unknown) {
      this.copyError.set(error instanceof Error
        ? 'Could not copy the link. Select and copy it manually.'
        : 'Copying is unavailable. Select and copy the link manually.');
    }
  }
}
