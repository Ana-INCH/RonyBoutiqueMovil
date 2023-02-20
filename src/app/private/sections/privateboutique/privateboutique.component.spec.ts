import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivateboutiqueComponent } from './privateboutique.component';

describe('PrivateboutiqueComponent', () => {
  let component: PrivateboutiqueComponent;
  let fixture: ComponentFixture<PrivateboutiqueComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivateboutiqueComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivateboutiqueComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
