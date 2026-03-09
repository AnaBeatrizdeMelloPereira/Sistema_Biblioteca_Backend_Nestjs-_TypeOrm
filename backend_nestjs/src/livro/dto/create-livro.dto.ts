export class CreateLivroDto {
    titulo: string;
    anoPublicacao?: Date;
    isbn?: string;
    qtdDisponivel: number;
    autorId: number;
}
