import { TestBed } from '@angular/core/testing';
import { loadingService } from './loading.service';

describe('loadingService', () => {
  let service: loadingService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [loadingService],
    });

    service = TestBed.inject(loadingService);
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
