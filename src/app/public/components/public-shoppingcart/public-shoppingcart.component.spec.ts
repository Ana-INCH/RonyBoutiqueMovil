import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicShoppingcartComponent } from './public-shoppingcart.component';

describe('PublicShoppingcartComponent', () => {
  let component: PublicShoppingcartComponent;
  let fixture: ComponentFixture<PublicShoppingcartComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PublicShoppingcartComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicShoppingcartComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
