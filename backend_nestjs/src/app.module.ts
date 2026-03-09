import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { LivroModule } from './livro/livro.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AutorModule } from './autor/autor.module';
import { UsuarioModule } from './usuario/usuario.module';
import { EmprestimoModule } from './emprestimo/emprestimo.module';

@Module({
  imports: [UsuarioModule, LivroModule, AutorModule, EmprestimoModule,
  TypeOrmModule.forRoot({
          type: 'mysql',
          host: 'localhost',
          port: 3306,
          username: 'root',
          password: '',
          database: 'op_aula02',
          autoLoadEntities: true,
          synchronize: true,
        }),
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
