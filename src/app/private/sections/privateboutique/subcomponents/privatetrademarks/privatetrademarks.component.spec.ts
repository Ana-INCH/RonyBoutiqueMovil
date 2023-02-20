import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivatetrademarksComponent } from './privatetrademarks.component';

describe('PrivatetrademarksComponent', () => {
  let component: PrivatetrademarksComponent;
  let fixture: ComponentFixture<PrivatetrademarksComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivatetrademarksComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivatetrademarksComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
