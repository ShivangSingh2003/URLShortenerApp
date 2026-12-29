import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute, provideRouter } from '@angular/router';
import { of } from 'rxjs';
import { UrlApi } from '../../../core/services/url-service/url-api';
import { StatsPage } from './stats-page';

describe('StatsPage', () => {
  let component: StatsPage;
  let fixture: ComponentFixture<StatsPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StatsPage],
      providers: [
        provideRouter([]),
        {
          provide: ActivatedRoute,
          useValue: {
            snapshot: {
              paramMap: {
                get: () => 'abc123',
              },
            },
          },
        },
        {
          provide: UrlApi,
          useValue: {
            getUrlAnalytics: () => of({
              longUrl: 'https://example.com',
              shortUrl: 'https://sho.rt/abc123',
              totalClicksForUrl: 0,
              referrersInfo: [],
              clicksOverTime: [],
            }),
          },
        },
      ],
    }).compileComponents();

    fixture = TestBed.createComponent(StatsPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
