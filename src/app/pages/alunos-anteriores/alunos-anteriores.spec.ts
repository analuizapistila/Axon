import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AlunosAnteriores } from './alunos-anteriores';

describe('AlunosAnteriores', () => {
  let component: AlunosAnteriores;
  let fixture: ComponentFixture<AlunosAnteriores>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AlunosAnteriores],
    }).compileComponents();

    fixture = TestBed.createComponent(AlunosAnteriores);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
