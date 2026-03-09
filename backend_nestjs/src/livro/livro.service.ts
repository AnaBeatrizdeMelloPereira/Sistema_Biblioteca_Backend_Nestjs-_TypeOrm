import { Injectable } from '@nestjs/common';
import { CreateLivroDto } from './dto/create-livro.dto';
import { UpdateLivroDto } from './dto/update-livro.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Livro } from './entities/livro.entity';
import { Repository } from 'typeorm';
import { Autor } from 'src/autor/entities/autor.entity';

@Injectable()
export class LivroService {

  constructor(
    @InjectRepository(Livro)
    private readonly livroRepository: Repository<Livro>,

    @InjectRepository(Autor)
    private readonly autorRepository: Repository<Autor>,
  ) {}

  async create(createLivroDto: CreateLivroDto) {
    const { autorId, ...rest } = createLivroDto;

    const autor = await this.autorRepository.findOne( 
      {
        where: { id: autorId }
      }
    );

    if (!autor) {
      throw new Error('Autor não encontrado');
    }

    const livro = this.livroRepository.create({
      ...rest,
      autor,
    });

    return this.livroRepository.save(livro);
  }

  findAll() {
    return this.livroRepository.find({
      relations: ['autor']
    });
  }

  findOne(id: number) {
    return this.livroRepository.findOne({ 
      where: {id},
      relations: ["autor"]
    });
  }

  update(id: number, updateLivroDto: UpdateLivroDto) {
    return `This action updates a #${id} livro`;
  }

  remove(id: number) {
    return `This action removes a #${id} livro`;
  }
}
