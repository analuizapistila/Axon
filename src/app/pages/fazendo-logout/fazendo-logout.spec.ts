import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FazendoLogout } from './fazendo-logout';

describe('FazendoLogout', () => {
  let component: FazendoLogout;
  let fixture: ComponentFixture<FazendoLogout>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FazendoLogout],
    }).compileComponents();

    fixture = TestBed.createComponent(FazendoLogout);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
