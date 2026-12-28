import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MyUrls } from './my-urls';

describe('MyUrls', () => {
  let component: MyUrls;
  let fixture: ComponentFixture<MyUrls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyUrls],
    }).compileComponents();

    fixture = TestBed.createComponent(MyUrls);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
