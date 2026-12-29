import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { AuthApi } from '../../core/services/auth-service/auth-api';
import { UrlApi } from '../../core/services/url-service/url-api';
import { MyUrls } from './my-urls';

describe('MyUrls', () => {
  let component: MyUrls;
  let fixture: ComponentFixture<MyUrls>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MyUrls],
      providers: [
        provideRouter([]),
        {
          provide: UrlApi,
          useValue: {
            getUserUrls: () => of({ userOwnedUrls: [] }),
          },
        },
        {
          provide: AuthApi,
          useValue: {
            isLoggedIn: () => true,
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(MyUrls);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
