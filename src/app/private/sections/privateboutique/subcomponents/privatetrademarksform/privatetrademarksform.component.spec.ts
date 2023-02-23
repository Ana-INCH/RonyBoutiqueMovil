import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivatetrademarksformComponent } from './privatetrademarksform.component';

describe('PrivatetrademarksformComponent', () => {
  let component: PrivatetrademarksformComponent;
  let fixture: ComponentFixture<PrivatetrademarksformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivatetrademarksformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivatetrademarksformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
