import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { LaminotteComponent } from './laminotte.component';

describe('LaminotteComponent', () => {
  let component: LaminotteComponent;
  let fixture: ComponentFixture<LaminotteComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ LaminotteComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LaminotteComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
