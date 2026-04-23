import { Component } from '@angular/core';
import { BotaoConfirmar } from "../../shared/botao-confirmar/botao-confirmar";
import { Cartao } from "../../shared/cartao/cartao";

@Component({
  selector: 'app-home-p',
  imports: [BotaoConfirmar, Cartao],
  templateUrl: './home-p.html',
  styleUrl: './home-p.css',
})
export class HomeP { }
