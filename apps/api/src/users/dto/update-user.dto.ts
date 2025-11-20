import { PartialType } from '@nestjs/mapped-types';
import { CreateUserDto } from './create-user.dto';
import { IsOptional, IsString } from 'class-validator';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @IsOptional()
  @IsString({ message: '用户名必须是字符串' })
  username?: string;

  @IsOptional()
  @IsString({ message: '头像必须是字符串' })
  avatar?: string;
}