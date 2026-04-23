import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdicionarFuncionarios } from './adicionar-funcionarios';

describe('AdicionarFuncionarios', () => {
  let component: AdicionarFuncionarios;
  let fixture: ComponentFixture<AdicionarFuncionarios>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdicionarFuncionarios],
    }).compileComponents();

    fixture = TestBed.createComponent(AdicionarFuncionarios);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
