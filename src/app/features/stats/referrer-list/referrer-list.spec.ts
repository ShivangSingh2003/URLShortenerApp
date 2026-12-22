import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReferrerList } from './referrer-list';

describe('ReferrerList', () => {
  let component: ReferrerList;
  let fixture: ComponentFixture<ReferrerList>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReferrerList],
    }).compileComponents();

    fixture = TestBed.createComponent(ReferrerList);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
