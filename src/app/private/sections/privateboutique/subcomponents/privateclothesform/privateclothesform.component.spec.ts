import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivateclothesformComponent } from './privateclothesform.component';

describe('PrivateclothesformComponent', () => {
  let component: PrivateclothesformComponent;
  let fixture: ComponentFixture<PrivateclothesformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivateclothesformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivateclothesformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
