import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ChamadasRecentes } from './chamadas-recentes';

describe('ChamadasRecentes', () => {
  let component: ChamadasRecentes;
  let fixture: ComponentFixture<ChamadasRecentes>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ChamadasRecentes],
    }).compileComponents();

    fixture = TestBed.createComponent(ChamadasRecentes);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
