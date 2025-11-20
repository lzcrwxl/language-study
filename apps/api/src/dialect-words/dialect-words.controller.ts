import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
  Query,
  Request,
} from '@nestjs/common';
import { DialectWordsService } from './dialect-words.service';
import { CreateDialectWordDto } from './dto/create-dialect-word.dto';
import { UpdateDialectWordDto } from './dto/update-dialect-word.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('dialect-words')
export class DialectWordsController {
  constructor(private readonly dialectWordsService: DialectWordsService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createDialectWordDto: CreateDialectWordDto) {
    return this.dialectWordsService.create(createDialectWordDto);
  }

  @Get()
  findAll(
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
  ) {
    return this.dialectWordsService.findAll(categoryId, search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.dialectWordsService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(
    @Param('id') id: string,
    @Body() updateDialectWordDto: UpdateDialectWordDto,
  ) {
    return this.dialectWordsService.update(id, updateDialectWordDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.dialectWordsService.remove(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/favorite')
  addToFavorites(@Request() req, @Param('id') dialectWordId: string) {
    return this.dialectWordsService.addToFavorites(req.user.userId, dialectWordId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id/favorite')
  removeFromFavorites(@Request() req, @Param('id') dialectWordId: string) {
    return this.dialectWordsService.removeFromFavorites(req.user.userId, dialectWordId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/progress')
  updateProgress(
    @Request() req,
    @Param('id') dialectWordId: string,
    @Body('isLearned') isLearned: boolean,
  ) {
    return this.dialectWordsService.updateProgress(req.user.userId, dialectWordId, isLearned);
  }
}