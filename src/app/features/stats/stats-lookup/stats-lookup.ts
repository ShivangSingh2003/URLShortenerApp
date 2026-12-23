import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-stats-lookup',
  styleUrl: './stats-lookup.css',
  templateUrl: './stats-lookup.html',
})
export class StatsLookup {
  private readonly _router = inject(Router);

  statsLookup(shortCode: string): void {
    const code = shortCode.trim();
    if (code) {
      this._router.navigate(['/stats', code]);
    }
  }
}
