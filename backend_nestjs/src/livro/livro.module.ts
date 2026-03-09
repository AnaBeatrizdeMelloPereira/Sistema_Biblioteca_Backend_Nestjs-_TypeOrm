import { Module } from '@nestjs/common';
import { LivroService } from './livro.service';
import { LivroController } from './livro.controller';
import { Livro } from './entities/livro.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Autor } from 'src/autor/entities/autor.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Livro, Autor])],
  controllers: [LivroController],
  providers: [LivroService],
})
export class LivroModule {}
