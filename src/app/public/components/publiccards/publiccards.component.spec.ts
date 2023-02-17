import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PubliccardsComponent } from './publiccards.component';

describe('PubliccardsComponent', () => {
  let component: PubliccardsComponent;
  let fixture: ComponentFixture<PubliccardsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PubliccardsComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PubliccardsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
