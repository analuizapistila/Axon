import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TelaTv } from './tela-tv';

describe('TelaTv', () => {
  let component: TelaTv;
  let fixture: ComponentFixture<TelaTv>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TelaTv],
    }).compileComponents();

    fixture = TestBed.createComponent(TelaTv);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
