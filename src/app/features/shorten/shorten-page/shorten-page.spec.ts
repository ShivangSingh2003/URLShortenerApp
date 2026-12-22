import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ShortenPage } from './shorten-page';

describe('ShortenPage', () => {
  let component: ShortenPage;
  let fixture: ComponentFixture<ShortenPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShortenPage],
    }).compileComponents();

    fixture = TestBed.createComponent(ShortenPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
