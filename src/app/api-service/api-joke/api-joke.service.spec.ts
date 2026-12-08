import { TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';

import { ApiJokeService } from './api-joke.service';

describe('ApiJokeService', () => {
  let service: ApiJokeService;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()]
    });
    service = TestBed.inject(ApiJokeService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
