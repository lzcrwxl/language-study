import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  // 创建分类
  const dialectCategories = await Promise.all([
    prisma.category.create({
      data: {
        name: '日常用语',
        description: '日常生活中常用的上海话词汇',
        type: 'dialect',
      },
    }),
    prisma.category.create({
      data: {
        name: '商务用语',
        description: '商务场合使用的上海话表达',
        type: 'dialect',
      },
    }),
    prisma.category.create({
      data: {
        name: '传统文化',
        description: '体现上海传统文化的词汇',
        type: 'dialect',
      },
    }),
  ])

  const videoCategories = await Promise.all([
    prisma.category.create({
      data: {
        name: '入门教程',
        description: '适合初学者的基础教学视频',
        type: 'video',
      },
    }),
    prisma.category.create({
      data: {
        name: '进阶教程',
        description: '适合有一定基础的学习者',
        type: 'video',
      },
    }),
    prisma.category.create({
      data: {
        name: '高级教程',
        description: '适合高级学习者的复杂内容',
        type: 'video',
      },
    }),
  ])

  // 创建示例词汇
  await Promise.all([
    prisma.dialectWord.create({
      data: {
        chineseWord: '你好',
        shanghaiPronunciation: 'nong hao',
        pinyin: 'nóng hǎo',
        meaning: '问候语，表示打招呼',
        exampleSentence: '侬好，今朝天气老好额。',
        categoryId: dialectCategories[0].id,
      },
    }),
    prisma.dialectWord.create({
      data: {
        chineseWord: '谢谢',
        shanghaiPronunciation: 'xia xia nong',
        pinyin: 'xiá xiá nóng',
        meaning: '表示感谢',
        exampleSentence: '谢谢侬帮我忙。',
        categoryId: dialectCategories[0].id,
      },
    }),
    prisma.dialectWord.create({
      data: {
        chineseWord: '再见',
        shanghaiPronunciation: 'zai wei',
        pinyin: 'zài wéi',
        meaning: '告别用语',
        exampleSentence: '再会，明朝见。',
        categoryId: dialectCategories[0].id,
      },
    }),
    prisma.dialectWord.create({
      data: {
        chineseWord: '吃饭',
        shanghaiPronunciation: 'qia fan',
        pinyin: 'qià fàn',
        meaning: '用餐，吃东西',
        exampleSentence: '侬恰过饭了伐？',
        categoryId: dialectCategories[0].id,
      },
    }),
    prisma.dialectWord.create({
      data: {
        chineseWord: '老板',
        shanghaiPronunciation: 'lao ban',
        pinyin: 'lǎo bǎn',
        meaning: '商店或公司的负责人',
        exampleSentence: '老板，买点啥？',
        categoryId: dialectCategories[1].id,
      },
    }),
  ])

  // 创建示例视频
  await Promise.all([
    prisma.video.create({
      data: {
        title: '上海话基础发音教程',
        description: '学习上海话的基本发音规则和技巧',
        videoUrl: 'https://example.com/video1.mp4',
        thumbnailUrl: 'https://example.com/thumb1.jpg',
        duration: 600,
        level: 'beginner',
        categoryId: videoCategories[0].id,
      },
    }),
    prisma.video.create({
      data: {
        title: '日常对话练习',
        description: '通过实际对话场景学习上海话',
        videoUrl: 'https://example.com/video2.mp4',
        thumbnailUrl: 'https://example.com/thumb2.jpg',
        duration: 900,
        level: 'intermediate',
        categoryId: videoCategories[1].id,
      },
    }),
    prisma.video.create({
      data: {
        title: '上海话文化背景',
        description: '了解上海话的历史文化背景',
        videoUrl: 'https://example.com/video3.mp4',
        thumbnailUrl: 'https://example.com/thumb3.jpg',
        duration: 1200,
        level: 'advanced',
        categoryId: videoCategories[2].id,
      },
    }),
  ])

  console.log('数据库种子数据创建完成！')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(async () => {
    await prisma.$disconnect()
  })