import { Perfil } from "./UsuarioResponse";

export interface UsuarioUpdateForm{
    nome: string,
    cpf: string,
    email: string,
    perfil: Perfil,
    ativo: boolean
}