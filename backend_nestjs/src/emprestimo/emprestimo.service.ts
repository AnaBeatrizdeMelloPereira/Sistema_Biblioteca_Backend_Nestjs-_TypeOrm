import { Injectable } from '@nestjs/common';
import { CreateEmprestimoDto } from './dto/create-emprestimo.dto';
import { UpdateEmprestimoDto } from './dto/update-emprestimo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Emprestimo } from './entities/emprestimo.entity';
import { In, Repository } from 'typeorm';
import { Livro } from 'src/livro/entities/livro.entity';
import { Usuario } from 'src/usuario/entities/usuario.entity';

@Injectable()
export class EmprestimoService {

  constructor(
    @InjectRepository(Emprestimo)
    private readonly emprestimoRepository: Repository<Emprestimo>,

    @InjectRepository(Livro)
    private readonly livroRepository: Repository<Livro>,

    @InjectRepository(Usuario)
    private readonly usuarioRepository: Repository<Usuario>
  ){}

  async create(createEmprestimoDto: CreateEmprestimoDto) {
    const { usuarioId, livroIds, ...rest} = createEmprestimoDto;

    const usuario = await this.usuarioRepository.findOne( {
          where: { id: usuarioId }
        }
    );

    if (!usuario){
      throw new Error('Usuário não encontrado');
    }

    const livros = await this.livroRepository.find({
      where: { id: In(livroIds) },
    });

    if (livros.length !== livroIds.length) {
      throw new Error('Um ou mais livros não foram encontrados');
    }

    const emprestimo = this.emprestimoRepository.create({
      ...rest,
      usuario,
      livros,
      status: 'emprestado'
    });

    for (const livro of livros) {
      if (livro.qtdDisponivel <= 0) {
        throw new Error(`O livro "${livro.titulo}" não está disponível.`);
      }
      livro.qtdDisponivel -= 1;
    }

    await this.livroRepository.save(livros);
    
    return this.emprestimoRepository.save(emprestimo);
  }

  findAll() {
    return this.emprestimoRepository.find({
      relations: ['usuario', 'livros']
    });
  }

  findOne(id: number) {
    return this.emprestimoRepository.findOne({ 
      where: {id},
      relations: ['usuario', 'livros']
    });
  }

  async update(id: number, updateEmprestimoDto: UpdateEmprestimoDto) {
    const emprestimo = await this.emprestimoRepository.findOne( {
      where: { id },
      relations: ['livros']
    });

    if (!emprestimo) {
      throw new Error('Empréstimo não encontrado');
    }

    const previousStatus = emprestimo.status;
    let newStatus: string;
    if (updateEmprestimoDto.status !== undefined && updateEmprestimoDto.status !== null) {
      newStatus = updateEmprestimoDto.status;
    } else {
      newStatus = previousStatus;
    }

    //Object.assign(emprestimo, updateEmprestimoDto);
    if (updateEmprestimoDto.status) {
      emprestimo.status = updateEmprestimoDto.status;
    }
    if (updateEmprestimoDto.dataDevolucao) {
      emprestimo.dataDevolucao = updateEmprestimoDto.dataDevolucao;
    }

    if (previousStatus === 'emprestado' && newStatus === 'devolvido' ) {
      for (const livro of emprestimo.livros) {
        livro.qtdDisponivel += 1;
      }
      await this.livroRepository.save(emprestimo.livros);
    }

    return this.emprestimoRepository.save(emprestimo);
  }

  remove(id: number) {
    return `This action removes a #${id} emprestimo`;
  }
}
