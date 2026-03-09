import { Livro } from "src/livro/entities/livro.entity";
import { Usuario } from "src/usuario/entities/usuario.entity";
import { Column, Entity, JoinColumn, ManyToOne, ManyToMany, JoinTable } from "typeorm";

@Entity( "emprestimos" )
class Emprestimo {

    @Column( {primary: true, generated: true} )
    id: number;

    @Column( {type: 'date'} )
    dataEmprestimo: Date;

    @Column( {type: 'date'} )
    dataDevolucaoPrevista: Date;

    @Column( {type: 'date', nullable: true } )
    dataDevolucao: Date;

    @Column({
        type: "enum",
        enum: ["emprestado", "devolvido", "atrasado"],
        default: "emprestado"
    })
    status: string;

    @ManyToOne( () => Usuario, (usuario) => usuario.emprestimos )
    @JoinColumn({ name: "usuario_id" })
    usuario: Usuario;

    @ManyToMany(() => Livro, (livro) => livro.emprestimos)
    @JoinTable({
        name: "emprestimo_livro",
        joinColumn: { name: "emprestimo_id", referencedColumnName: "id" },
        inverseJoinColumn: { name: "livro_id", referencedColumnName: "id" }
    })
    livros: Livro[];
}

export { Emprestimo };