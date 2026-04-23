export interface UsuarioResponse{
    id: number,
    nome: string,
    cpf: string,
    email: string,
    perfil: Perfil,
    ativo: boolean,
    senhaAlterada: boolean
}

export enum Perfil{
    MASTER, ADIMIN, FUNCIONARIO
}