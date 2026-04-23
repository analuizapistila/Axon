export interface Turma{
    Id: number,
    nome: String,
    turno: Turno,
    anoLetivo: boolean
}

export enum Turno{
    MANHA, TARDE, NOITE, INTEGRAL
}