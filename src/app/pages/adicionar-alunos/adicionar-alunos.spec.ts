import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdicionarAlunos } from './adicionar-alunos';

describe('AdicionarAlunos', () => {
  let component: AdicionarAlunos;
  let fixture: ComponentFixture<AdicionarAlunos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdicionarAlunos],
    }).compileComponents();

    fixture = TestBed.createComponent(AdicionarAlunos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
