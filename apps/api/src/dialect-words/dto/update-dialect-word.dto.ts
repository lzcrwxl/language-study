import { PartialType } from '@nestjs/mapped-types';
import { CreateDialectWordDto } from './create-dialect-word.dto';

export class UpdateDialectWordDto extends PartialType(CreateDialectWordDto) {}