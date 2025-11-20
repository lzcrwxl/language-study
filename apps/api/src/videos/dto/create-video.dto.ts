import { IsNotEmpty, IsString, IsOptional, IsUUID, IsNumber, Min } from 'class-validator';

export class CreateVideoDto {
  @IsNotEmpty({ message: '视频标题不能为空' })
  @IsString({ message: '视频标题必须是字符串' })
  title: string;

  @IsOptional()
  @IsString({ message: '视频描述必须是字符串' })
  description?: string;

  @IsNotEmpty({ message: '视频URL不能为空' })
  @IsString({ message: '视频URL必须是字符串' })
  videoUrl: string;

  @IsOptional()
  @IsString({ message: '缩略图URL必须是字符串' })
  thumbnailUrl?: string;

  @IsOptional()
  @IsNumber({}, { message: '视频时长必须是数字' })
  @Min(0, { message: '视频时长不能为负数' })
  duration?: number;

  @IsNotEmpty({ message: '分类ID不能为空' })
  @IsUUID('4', { message: '分类ID格式不正确' })
  categoryId: string;
}