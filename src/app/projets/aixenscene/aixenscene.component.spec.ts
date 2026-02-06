import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { AixensceneComponent } from './aixenscene.component';

describe('AixensceneComponent', () => {
  let component: AixensceneComponent;
  let fixture: ComponentFixture<AixensceneComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ AixensceneComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(AixensceneComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
