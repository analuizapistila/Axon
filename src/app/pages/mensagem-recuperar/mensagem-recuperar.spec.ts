import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MensagemRecuperar } from './mensagem-recuperar';

describe('MensagemRecuperar', () => {
  let component: MensagemRecuperar;
  let fixture: ComponentFixture<MensagemRecuperar>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MensagemRecuperar],
    }).compileComponents();

    fixture = TestBed.createComponent(MensagemRecuperar);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
