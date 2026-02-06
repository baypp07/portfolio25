import { async, ComponentFixture, TestBed } from '@angular/core/testing';

import { KoolgangComponent } from './koolgang.component';

describe('KoolgangComponent', () => {
  let component: KoolgangComponent;
  let fixture: ComponentFixture<KoolgangComponent>;

  beforeEach(async(() => {
    TestBed.configureTestingModule({
      declarations: [ KoolgangComponent ]
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(KoolgangComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
