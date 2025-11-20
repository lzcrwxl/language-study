import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateDialectWordDto } from './dto/create-dialect-word.dto';
import { UpdateDialectWordDto } from './dto/update-dialect-word.dto';

@Injectable()
export class DialectWordsService {
  constructor(private prisma: PrismaService) {}

  async create(createDialectWordDto: CreateDialectWordDto) {
    return this.prisma.dialectWord.create({
      data: createDialectWordDto,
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
        { shanghainese: { contains: search, mode: 'insensitive' } },
        { mandarin: { contains: search, mode: 'insensitive' } },
        { pinyin: { contains: search, mode: 'insensitive' } },
        { meaning: { contains: search, mode: 'insensitive' } },
      ];
    }

    return this.prisma.dialectWord.findMany({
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
    return this.prisma.dialectWord.findUnique({
      where: { id },
      include: {
        category: true,
        userProgress: true,
        userFavorites: true,
      },
    });
  }

  async update(id: string, updateDialectWordDto: UpdateDialectWordDto) {
    return this.prisma.dialectWord.update({
      where: { id },
      data: updateDialectWordDto,
      include: {
        category: true,
      },
    });
  }

  async remove(id: string) {
    return this.prisma.dialectWord.delete({
      where: { id },
    });
  }

  async addToFavorites(userId: string, dialectWordId: string) {
    return this.prisma.userFavorite.create({
      data: {
        userId,
        dialectWordId,
      },
    });
  }

  async removeFromFavorites(userId: string, dialectWordId: string) {
    return this.prisma.userFavorite.deleteMany({
      where: {
        userId,
        dialectWordId,
      },
    });
  }

  async updateProgress(userId: string, dialectWordId: string, isLearned: boolean) {
    return this.prisma.userProgress.upsert({
      where: {
        userId_dialectWordId: {
          userId,
          dialectWordId,
        },
      },
      update: {
        isLearned,
        lastStudiedAt: new Date(),
      },
      create: {
        userId,
        dialectWordId,
        isLearned,
        lastStudiedAt: new Date(),
      },
    });
  }
}