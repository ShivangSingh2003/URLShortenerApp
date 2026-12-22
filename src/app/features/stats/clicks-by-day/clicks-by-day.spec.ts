import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ClicksByDay } from './clicks-by-day';

describe('ClicksByDay', () => {
  let component: ClicksByDay;
  let fixture: ComponentFixture<ClicksByDay>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ClicksByDay],
    }).compileComponents();

    fixture = TestBed.createComponent(ClicksByDay);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
