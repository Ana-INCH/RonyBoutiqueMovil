import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PrivateinicioComponent } from './privateinicio.component';

describe('PrivateinicioComponent', () => {
  let component: PrivateinicioComponent;
  let fixture: ComponentFixture<PrivateinicioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ PrivateinicioComponent ]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PrivateinicioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
