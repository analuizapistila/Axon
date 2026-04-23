import { Routes } from '@angular/router';
import { Login } from './pages/login/login';
import { Navegacao } from './layouts/navegacao/navegacao';
import { HomeP } from './pages/home-p/home-p';
import { HomeS } from './pages/home-s/home-s';
import { Turmas } from './pages/turmas/turmas';
import { Alunos } from './pages/alunos/alunos';
import { ChamadasRecentes } from './pages/chamadas-recentes/chamadas-recentes';
import { Chat } from './pages/chat/chat';
import { Historico } from './pages/historico/historico';
import { RecuperarSenha } from './pages/recuperar-senha/recuperar-senha';
import { AlunosAnteriores } from './pages/alunos-anteriores/alunos-anteriores';
import { MinhaConta } from './pages/minha-conta/minha-conta';
import { AdicionarAlunos } from './pages/adicionar-alunos/adicionar-alunos';
import { AdicionarFuncionarios } from './pages/adicionar-funcionarios/adicionar-funcionarios';
import { FazendoLogin } from './pages/fazendo-login/fazendo-login';
import { FazendoLogout } from './pages/fazendo-logout/fazendo-logout';
import { FazendoCadastro } from './pages/fazendo-cadastro/fazendo-cadastro';
import { MensagemRecuperar } from './pages/mensagem-recuperar/mensagem-recuperar';
import { TelaTv } from './pages/tela-tv/tela-tv';
import { CadastrarTurma } from './pages/cadastrar-turma/cadastrar-turma';

export const routes: Routes = [
    {
        path: "login",
        component: Login
    },

    {
        path: "",
        component: Navegacao,
        children: [
            {
                path: "home-p",
                component: HomeP
            },
            {
                path: "home-s",
                component: HomeS
            },
            {
                path: "turmas",
                component: Turmas
            },
            {
                path: "alunos",
                component: Alunos
            },
            {
                path: "chamadas-recentes",
                component: ChamadasRecentes
            },
            {
                path: "chat",
                component: Chat
            },
            {
                path: "historico",
                component: Historico
            },
            {
                path: "recuperar-senha",
                component: RecuperarSenha
            },
            {
                path: "login",
                component: Login
            },
            {
                path:"alunos-anteriores",
                component: AlunosAnteriores
            },
            {
                path: "minha-conta",
                component: MinhaConta
            },
            {
                path: "adicionar-alunos",
                component: AdicionarAlunos
            },
            {
                path: "cadastrar-turma",
                component: CadastrarTurma
            },
            {
                path: "adicionar-funcionarios",
                component: AdicionarFuncionarios
            },
            {
                path: "fazendo-login",
                component: FazendoLogin
            },
            {
                path: "fazendo-logout",
                component: FazendoLogout
            },
            {
                path: "fazendo-cadastro",
                component: FazendoCadastro
            },
            {
                path: "mensagem-recuperar",
                component: MensagemRecuperar
            },
            {
                path: "tela-tv",
                component: TelaTv
            }
        ]
    }
];
