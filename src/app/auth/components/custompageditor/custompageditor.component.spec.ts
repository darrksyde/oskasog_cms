import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CustompageditorComponent } from './custompageditor.component';

describe('CustompageditorComponent', () => {
  let component: CustompageditorComponent;
  let fixture: ComponentFixture<CustompageditorComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CustompageditorComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CustompageditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
