import { Emprestimo } from "src/emprestimo/entities/emprestimo.entity";
import { Column, Entity, OneToMany } from "typeorm";

@Entity( "usuarios" )
class Usuario {
    @Column({ primary: true, generated: true})
    id: number;

    @Column({ length: 250 })
    nome: string;

    @Column({length:250})
    email: string;

    @Column({length:11})
    telefone: string;

    @Column({ type: 'date'} )
    dataCadastro: Date;

    @OneToMany( () => Emprestimo, (emprestimo) => emprestimo.usuario )
    emprestimos: Emprestimo[];
}

export { Usuario };