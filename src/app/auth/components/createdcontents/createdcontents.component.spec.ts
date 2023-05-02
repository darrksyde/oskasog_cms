import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CreatedcontentsComponent } from './createdcontents.component';

describe('CreatedcontentsComponent', () => {
  let component: CreatedcontentsComponent;
  let fixture: ComponentFixture<CreatedcontentsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ CreatedcontentsComponent ]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(CreatedcontentsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
