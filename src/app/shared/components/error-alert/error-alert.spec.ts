import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ErrorAlert } from './error-alert';

describe('ErrorAlert', () => {
  let component: ErrorAlert;
  let fixture: ComponentFixture<ErrorAlert>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ErrorAlert],
    }).compileComponents();

    fixture = TestBed.createComponent(ErrorAlert);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('message', 'Invalid URL format.');
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders its message as an alert', () => {
    fixture.detectChanges();
    expect(fixture.nativeElement.querySelector('[role="alert"]')?.textContent).toContain('Invalid URL format.');
  });
});
