import { PartialType } from '@nestjs/mapped-types';
import { CreateEmprestimoDto } from './create-emprestimo.dto';

export class UpdateEmprestimoDto extends PartialType(CreateEmprestimoDto) {
    status?: 'emprestado' | 'devolvido' | 'atrasado';
    dataDevolucao?: Date;
}
