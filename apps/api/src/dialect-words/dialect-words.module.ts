import { Module } from '@nestjs/common';
import { DialectWordsService } from './dialect-words.service';
import { DialectWordsController } from './dialect-words.controller';
import { PrismaService } from '../prisma/prisma.service';

@Module({
  controllers: [DialectWordsController],
  providers: [DialectWordsService, PrismaService],
  exports: [DialectWordsService],
})
export class DialectWordsModule {}