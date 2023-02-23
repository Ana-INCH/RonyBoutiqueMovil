import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivateiotComponent } from './privateiot.component';

describe('PrivateiotComponent', () => {
  let component: PrivateiotComponent;
  let fixture: ComponentFixture<PrivateiotComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivateiotComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivateiotComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
