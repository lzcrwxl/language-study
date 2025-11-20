import { IsNotEmpty, IsString, IsOptional, IsUUID } from 'class-validator';

export class CreateDialectWordDto {
  @IsNotEmpty({ message: '上海话不能为空' })
  @IsString({ message: '上海话必须是字符串' })
  shanghainese: string;

  @IsNotEmpty({ message: '普通话不能为空' })
  @IsString({ message: '普通话必须是字符串' })
  mandarin: string;

  @IsOptional()
  @IsString({ message: '拼音必须是字符串' })
  pinyin?: string;

  @IsOptional()
  @IsString({ message: '含义必须是字符串' })
  meaning?: string;

  @IsOptional()
  @IsString({ message: '例句必须是字符串' })
  example?: string;

  @IsOptional()
  @IsString({ message: '音频URL必须是字符串' })
  audioUrl?: string;

  @IsNotEmpty({ message: '分类ID不能为空' })
  @IsUUID('4', { message: '分类ID格式不正确' })
  categoryId: string;
}