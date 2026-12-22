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
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
