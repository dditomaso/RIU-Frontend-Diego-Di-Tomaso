import { TestBed } from '@angular/core/testing';
import { loadingInterceptor } from './loading.interceptor';

describe('loadingInterceptor', () => {
  let service: loadingInterceptor;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [loadingInterceptor],
    });

    service = TestBed.inject(loadingInterceptor);
  });

  it('should create', () => {
    expect(service).toBeTruthy();
  });

  it('should start loading when show is called', () => {
    service.show();
    expect(service.isLoading()).toBe(true);
  });

  it('should stop loading when hide is called', () => {
    service.show();
    service.hide();
    expect(service.isLoading()).toBe(false);
  });
});
