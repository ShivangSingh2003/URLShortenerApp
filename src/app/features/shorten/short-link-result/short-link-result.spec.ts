import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShortLinkResult } from './short-link-result';

describe('ShortLinkResult', () => {
  let component: ShortLinkResult;
  let fixture: ComponentFixture<ShortLinkResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortLinkResult],
    }).compileComponents();

    fixture = TestBed.createComponent(ShortLinkResult);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('response', {
      longUrl: 'https://example.com/long/path',
      shortUrl: 'https://sho.rt/abc123',
      createdAt: '2026-12-22T00:00:00.000Z',
    });
    fixture.detectChanges();
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('renders the short link and gives it to the copy button', () => {
    const link: HTMLAnchorElement = fixture.nativeElement.querySelector('.result-url');
    const button: HTMLButtonElement = fixture.nativeElement.querySelector('.copy-button');

    expect(link.href).toBe('https://sho.rt/abc123');
    expect(button.textContent).toContain('Copy link');
  });
});
