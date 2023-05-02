import { TestBed } from '@angular/core/testing';

import { ModaldialogService } from './modaldialog.service';

describe('ModaldialogService', () => {
  beforeEach(() => TestBed.configureTestingModule({}));

  it('should be created', () => {
    const service: ModaldialogService = TestBed.get(ModaldialogService);
    expect(service).toBeTruthy();
  });
});
