import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivatetypeclothesformComponent } from './privatetypeclothesform.component';

describe('PrivatetypeclothesformComponent', () => {
  let component: PrivatetypeclothesformComponent;
  let fixture: ComponentFixture<PrivatetypeclothesformComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivatetypeclothesformComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivatetypeclothesformComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
