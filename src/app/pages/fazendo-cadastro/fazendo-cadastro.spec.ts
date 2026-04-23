import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FazendoCadastro } from './fazendo-cadastro';

describe('FazendoCadastro', () => {
  let component: FazendoCadastro;
  let fixture: ComponentFixture<FazendoCadastro>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FazendoCadastro],
    }).compileComponents();

    fixture = TestBed.createComponent(FazendoCadastro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
