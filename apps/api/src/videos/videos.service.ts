import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateVideoDto } from './dto/create-video.dto';
import { UpdateVideoDto } from './dto/update-video.dto';

@Injectable()
export class VideosService {
  constructor(private prisma: PrismaService) {}

  async create(createVideoDto: CreateVideoDto) {
    return this.prisma.video.create({
      data: createVideoDto,
      include: {
        category: true,
      },
    });
  }

  async findAll(categoryId?: string, search?: string) {
    const where: any = {};
    
    if (categoryId) {
      where.categoryId = categoryId;
    }
    
    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.video.findMany({
      where,
      include: {
        category: true,
      },
      orderBy: {
        createdAt: 'desc',
      },
    });
  }

  async findOne(id: string) {
    return this.prisma.video.findUnique({
      where: { id },
      include: {
        category: true,
        userProgress: true,
        userFavorites: true,
      },
    });
  }

  async update(id: string, updateVideoDto: UpdateVideoDto) {
    return this.prisma.video.update({
      where: { id },
      data: updateVideoDto,
      include: {
        category: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.video.delete({
      where: { id },
    });
  }

  async addToFavorites(userId: string, videoId: string) {
    return this.prisma.userFavorite.create({
      data: {
        userId,
        videoId,
      },
    });
  }

  async removeFromFavorites(userId: string, videoId: string) {
    return this.prisma.userFavorite.deleteMany({
      where: {
        userId,
        videoId,
      },
    });
  }

  async updateProgress(userId: string, videoId: string, isCompleted: boolean, watchedDuration?: number) {
    return this.prisma.userProgress.upsert({
      where: {
        userId_videoId: {
          userId,
          videoId,
        },
      },
      update: {
        isCompleted,
        watchedDuration,
        lastStudiedAt: new Date(),
      },
      create: {
        userId,
        videoId,
        isCompleted,
        watchedDuration,
        lastStudiedAt: new Date(),
      },
    });
  }
}