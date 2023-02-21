import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivateclothesComponent } from './privateclothes.component';

describe('PrivateclothesComponent', () => {
  let component: PrivateclothesComponent;
  let fixture: ComponentFixture<PrivateclothesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivateclothesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivateclothesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
