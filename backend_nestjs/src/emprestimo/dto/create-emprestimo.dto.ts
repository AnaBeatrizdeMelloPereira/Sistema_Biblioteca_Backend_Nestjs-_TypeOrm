export class CreateEmprestimoDto {
    dataEmprestimo: Date;
    dataDevolucaoPrevista: Date;
    dataDevolucao?: Date;
    usuarioId: number;
    livroIds: number[];
}
