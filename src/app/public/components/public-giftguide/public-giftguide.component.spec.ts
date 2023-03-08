import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicGiftguideComponent } from './public-giftguide.component';

describe('PublicGiftguideComponent', () => {
  let component: PublicGiftguideComponent;
  let fixture: ComponentFixture<PublicGiftguideComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PublicGiftguideComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicGiftguideComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
