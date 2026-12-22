import { ComponentFixture, TestBed } from '@angular/core/testing';
import { StatsLookup } from './stats-lookup';

describe('StatsLookup', () => {
  let component: StatsLookup;
  let fixture: ComponentFixture<StatsLookup>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsLookup],
    }).compileComponents();

    fixture = TestBed.createComponent(StatsLookup);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
