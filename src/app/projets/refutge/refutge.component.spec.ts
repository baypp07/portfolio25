import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { RefutgeComponent } from './refutge.component';

describe('RefutgeComponent', () => {
  let component: RefutgeComponent;
  let fixture: ComponentFixture<RefutgeComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ RefutgeComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RefutgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
