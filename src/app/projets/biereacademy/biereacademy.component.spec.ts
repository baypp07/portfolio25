import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { BiereacademyComponent } from './biereacademy.component';

describe('BiereacademyComponent', () => {
  let component: BiereacademyComponent;
  let fixture: ComponentFixture<BiereacademyComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ BiereacademyComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(BiereacademyComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
