import { Column, Entity, OneToMany } from "typeorm";
import { Livro } from "src/livro/entities/livro.entity";

@Entity("autores")
class Autor {
    @Column({ primary: true, generated: true })
    id: number;

    @Column({ length: 250 })
    nome: string;

    @Column({ length: 100 })
    nacionalidade: string;

    @Column ({ type: 'date'})
    dataNascimento: Date;

    @OneToMany(() => Livro, (livro) => livro.autor)
    livros: Livro[];
}

export { Autor };
