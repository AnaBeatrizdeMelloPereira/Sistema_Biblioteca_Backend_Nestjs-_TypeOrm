import { Autor } from "src/autor/entities/autor.entity";
import { Emprestimo } from "src/emprestimo/entities/emprestimo.entity";
import { Column, Entity, JoinColumn, ManyToOne, ManyToMany } from "typeorm";

@Entity("livros")
class Livro {
    @Column({ primary: true, generated: true })
    id: number;

    @Column({ length: 100 })
    titulo: string;

    @Column({ type: 'date' })
    anoPublicacao: Date;

    @Column({ length: 13 })
    isbn: string;

    @Column()
    qtdDisponivel: number;

    @ManyToOne(() => Autor, (autor) => autor.livros)
    @JoinColumn({ name: "autor_id" })
    autor: Autor;

    @ManyToMany(() => Emprestimo, (emprestimo) => emprestimo.livros)
    emprestimos: Emprestimo[];
}

export { Livro };