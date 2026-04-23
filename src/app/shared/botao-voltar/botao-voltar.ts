import { Component, Input, input } from '@angular/core';
import {MatButtonModule} from '@angular/material/button';
import {MatIconModule} from '@angular/material/icon';

@Component({
  selector: 'app-botao-voltar',
  imports: [MatButtonModule, MatIconModule],
  templateUrl: './botao-voltar.html',
  styleUrl: './botao-voltar.css',
})
export class BotaoVoltar {
  @Input() texto: string = "";
}
