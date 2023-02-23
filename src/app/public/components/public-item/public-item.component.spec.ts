import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicItemComponent } from './public-item.component';

describe('PublicItemComponent', () => {
  let component: PublicItemComponent;
  let fixture: ComponentFixture<PublicItemComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PublicItemComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicItemComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
