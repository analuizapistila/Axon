import { Perfil } from "./UsuarioResponse";

export interface UsuarioForm{
    nome: string,
    cpf: string,
    email: string,
    perfil: Perfil
}