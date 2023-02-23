import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PublicHeadComponent } from './public-head.component';

describe('PublicHeadComponent', () => {
  let component: PublicHeadComponent;
  let fixture: ComponentFixture<PublicHeadComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PublicHeadComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PublicHeadComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
