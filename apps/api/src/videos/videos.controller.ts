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
import { VideosService } from './videos.service';
import { CreateVideoDto } from './dto/create-video.dto';
import { UpdateVideoDto } from './dto/update-video.dto';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

@Controller('videos')
export class VideosController {
  constructor(private readonly videosService: VideosService) {}

  @UseGuards(JwtAuthGuard)
  @Post()
  create(@Body() createVideoDto: CreateVideoDto) {
    return this.videosService.create(createVideoDto);
  }

  @Get()
  findAll(
    @Query('categoryId') categoryId?: string,
    @Query('search') search?: string,
  ) {
    return this.videosService.findAll(categoryId, search);
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.videosService.findOne(id);
  }

  @UseGuards(JwtAuthGuard)
  @Patch(':id')
  update(@Param('id') id: string, @Body() updateVideoDto: UpdateVideoDto) {
    return this.videosService.update(id, updateVideoDto);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.videosService.remove(id);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/favorite')
  addToFavorites(@Request() req, @Param('id') videoId: string) {
    return this.videosService.addToFavorites(req.user.userId, videoId);
  }

  @UseGuards(JwtAuthGuard)
  @Delete(':id/favorite')
  removeFromFavorites(@Request() req, @Param('id') videoId: string) {
    return this.videosService.removeFromFavorites(req.user.userId, videoId);
  }

  @UseGuards(JwtAuthGuard)
  @Post(':id/progress')
  updateProgress(
    @Request() req,
    @Param('id') videoId: string,
    @Body() body: { isCompleted: boolean; watchedDuration?: number },
  ) {
    return this.videosService.updateProgress(
      req.user.userId,
      videoId,
      body.isCompleted,
      body.watchedDuration,
    );
  }
}