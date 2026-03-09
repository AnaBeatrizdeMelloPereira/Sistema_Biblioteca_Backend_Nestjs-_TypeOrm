import { Module } from '@nestjs/common';
import { EmprestimoService } from './emprestimo.service';
import { EmprestimoController } from './emprestimo.controller';
import { Emprestimo } from './entities/emprestimo.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Livro } from 'src/livro/entities/livro.entity';
import { Usuario } from 'src/usuario/entities/usuario.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Emprestimo, Livro, Usuario])],
  controllers: [EmprestimoController],
  providers: [EmprestimoService],
})
export class EmprestimoModule {}
