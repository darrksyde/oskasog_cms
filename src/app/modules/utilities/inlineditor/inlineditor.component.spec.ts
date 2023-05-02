import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { InlineditorComponent } from './inlineditor.component';

describe('InlineditorComponent', () => {
  let component: InlineditorComponent;
  let fixture: ComponentFixture<InlineditorComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ InlineditorComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InlineditorComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
