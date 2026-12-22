import { ComponentFixture, TestBed } from '@angular/core/testing';
import { CopyButton } from './copy-button';

describe('CopyButton', () => {
  let component: CopyButton;
  let fixture: ComponentFixture<CopyButton>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CopyButton],
    }).compileComponents();

    fixture = TestBed.createComponent(CopyButton);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('text', 'https://sho.rt/abc123');
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('copies the supplied text and announces success', async () => {
    const originalClipboard = Object.getOwnPropertyDescriptor(navigator, 'clipboard');
    let copiedText: string | undefined;
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: {
        writeText: async (text: string) => {
          copiedText = text;
        },
      },
    });

    try {
      fixture.detectChanges();
      fixture.nativeElement.querySelector('button').click();
      await fixture.whenStable();
      fixture.detectChanges();

      expect(copiedText).toBe('https://sho.rt/abc123');
      expect(fixture.nativeElement.querySelector('button')?.textContent).toContain('Copied');
    } finally {
      if (originalClipboard) {
        Object.defineProperty(navigator, 'clipboard', originalClipboard);
      } else {
        Reflect.deleteProperty(navigator, 'clipboard');
      }
    }
  });
});
