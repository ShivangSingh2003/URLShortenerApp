import { Component, computed, input, output, signal } from '@angular/core';
import { FormField, form, maxLength, required, validate } from '@angular/forms/signals';

@Component({
  imports: [FormField],
  selector: 'app-shorten-form',
  styleUrl: './shorten-form.css',
  templateUrl: './shorten-form.html',
})
export class ShortenForm {
  readonly loading = input(false);
  readonly longUrlSubmit = output<string>();
  readonly valueChanged = output<void>();
  readonly submitted = signal(false);
  private readonly model = signal({ longUrl: '' });
  readonly urlForm = form(this.model, (path) => {
    required(path.longUrl, { message: 'Enter a long URL.' });
    maxLength(path.longUrl, 2048, { message: 'URLs must be 2048 characters or fewer.' });
    validate(path.longUrl, ({ value }) => {
      const rawValue = value();
      if (rawValue.length === 0) {
        return null;
      }

      const candidate = rawValue.trim();
      if (candidate.length === 0) {
        return { kind: 'url', message: 'Enter a valid URL that starts with http:// or https://' };
      }

      let parsedUrl: URL;
      try {
        parsedUrl = new URL(candidate);
      } catch (error: unknown) {
        if (error instanceof TypeError) {
          return { kind: 'url', message: 'Enter a valid URL that starts with http:// or https://' };
        }
        throw error;
      }

      if (parsedUrl.protocol !== 'http:' && parsedUrl.protocol !== 'https:') {
        return { kind: 'url', message: 'Enter a valid URL that starts with http:// or https://' };
      }

      return null;
    });
  });
  readonly showUrlError = computed(() => {
    const field = this.urlForm.longUrl();
    return (this.submitted() || field.touched()) && field.invalid();
  });

  submit(event: Event): void {
    event.preventDefault();
    this.submitted.set(true);

    if (this.loading() || this.urlForm().invalid()) {
      return;
    }

    this.longUrlSubmit.emit(this.model().longUrl.trim());
  }
}
