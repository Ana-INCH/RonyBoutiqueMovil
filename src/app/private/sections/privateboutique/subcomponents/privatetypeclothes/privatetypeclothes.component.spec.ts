import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivatetypeclothesComponent } from './privatetypeclothes.component';

describe('PrivatetypeclothesComponent', () => {
  let component: PrivatetypeclothesComponent;
  let fixture: ComponentFixture<PrivatetypeclothesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivatetypeclothesComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivatetypeclothesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
