import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DomainmanagerComponent } from './domainmanager.component';

describe('DomainmanagerComponent', () => {
  let component: DomainmanagerComponent;
  let fixture: ComponentFixture<DomainmanagerComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ DomainmanagerComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(DomainmanagerComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
