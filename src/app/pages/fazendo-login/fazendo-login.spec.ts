import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FazendoLogin } from './fazendo-login';

describe('FazendoLogin', () => {
  let component: FazendoLogin;
  let fixture: ComponentFixture<FazendoLogin>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FazendoLogin],
    }).compileComponents();

    fixture = TestBed.createComponent(FazendoLogin);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
