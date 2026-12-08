import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { ApiGameServersService } from './api-gameservers.service';

describe('ApiGameServersService', () => {
  let service: ApiGameServersService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(ApiGameServersService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
