import { Component } from '@angular/core';
import { BotaoVoltar } from "../../shared/botao-voltar/botao-voltar";
import { MatFormFieldModule } from '@angular/material/form-field';
import {MatSelectModule} from '@angular/material/select';
import {MatInputModule} from '@angular/material/input';
import {MatIconModule} from '@angular/material/icon';
import { BotaoConfirmar } from "../../shared/botao-confirmar/botao-confirmar";

@Component({
  selector: 'app-cadastrar-turma',
  imports: [BotaoVoltar, MatFormFieldModule, MatSelectModule, MatInputModule, MatIconModule, BotaoConfirmar],
  templateUrl: './cadastrar-turma.html',
  styleUrl: './cadastrar-turma.css',
})
export class CadastrarTurma { }
