import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShortenForm } from './shorten-form';

describe('ShortenForm', () => {
  let component: ShortenForm;
  let fixture: ComponentFixture<ShortenForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortenForm],
    }).compileComponents();

    fixture = TestBed.createComponent(ShortenForm);
    component = fixture.componentInstance;
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('emits a valid URL on submit', () => {
    const longUrl = 'https://example.com/long/path';
    let emittedUrl: string | undefined;
    component.longUrlSubmit.subscribe((value) => emittedUrl = value);

    const input: HTMLInputElement = fixture.nativeElement.querySelector('#long-url');
    input.value = longUrl;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    fixture.detectChanges();
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );

    expect(emittedUrl).toBe(longUrl);
  });

  it('shows validation messages instead of emitting an invalid URL', () => {
    let emitted = false;
    component.longUrlSubmit.subscribe(() => emitted = true);
    fixture.nativeElement.querySelector('form').dispatchEvent(
      new Event('submit', { bubbles: true, cancelable: true }),
    );
    fixture.detectChanges();

    expect(emitted).toBe(false);
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain('Enter a long URL.');
  });

  it('disables submit while a request is loading', () => {
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector('button[type="submit"]');
    expect(button.disabled).toBe(true);
  });
});
