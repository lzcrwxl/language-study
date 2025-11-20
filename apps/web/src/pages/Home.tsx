import { Link } from 'react-router-dom';
import { BookOpen, Video, TrendingUp, Users } from 'lucide-react';

export default function Home() {
  const stats = [
    { name: '词汇总数', value: '1,200+', icon: BookOpen },
    { name: '教学视频', value: '150+', icon: Video },
    { name: '学习进度', value: '85%', icon: TrendingUp },
    { name: '学习者', value: '5,000+', icon: Users },
  ];

  const featuredContent = [
    {
      id: 1,
      title: '基础问候语',
      type: 'dialect',
      description: '学习上海话的基本问候用语',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20traditional%20greeting%20scene%20with%20elderly%20people%20talking%20in%20traditional%20Chinese%20style&image_size=landscape_4_3',
    },
    {
      id: 2,
      title: '上海话发音入门',
      type: 'video',
      description: '掌握上海话的基本发音规则',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20teacher%20teaching%20Shanghai%20dialect%20pronunciation%20in%20modern%20classroom&image_size=landscape_4_3',
    },
    {
      id: 3,
      title: '日常用语大全',
      type: 'dialect',
      description: '生活中常用的上海话表达',
      image: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20street%20scene%20with%20people%20having%20daily%20conversations%20in%20traditional%20style&image_size=landscape_4_3',
    },
  ];

  return (
    <div className="space-y-8">
      {/* 欢迎横幅 */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-8 text-white">
        <div className="max-w-4xl">
          <h1 className="text-4xl font-bold mb-4">欢迎来到上海话学习平台 🏮</h1>
          <p className="text-xl mb-6 opacity-90">
            传承海派文化，学习地道上海话。从基础发音到日常对话，让您轻松掌握这门美丽的方言。
          </p>
          <div className="flex space-x-4">
            <Link
              to="/dialect"
              className="bg-white text-red-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
            >
              开始学习词汇
            </Link>
            <Link
              to="/videos"
              className="border-2 border-white text-white px-6 py-3 rounded-lg font-semibold hover:bg-white hover:text-red-600 transition-colors"
            >
              观看教学视频
            </Link>
          </div>
        </div>
      </div>

      {/* 统计数据 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <stat.icon className="h-8 w-8 text-red-600" />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* 精选内容 */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-gray-900">精选内容</h2>
          <Link to="/dialect" className="text-red-600 hover:text-red-700 font-medium">
            查看更多 →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredContent.map((item) => (
            <Link
              key={item.id}
              to={item.type === 'video' ? `/videos/${item.id}` : '/dialect'}
              className="group bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow"
            >
              <div className="aspect-video bg-gray-200 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center mb-2">
                  {item.type === 'video' ? (
                    <Video className="w-4 h-4 text-red-600 mr-2" />
                  ) : (
                    <BookOpen className="w-4 h-4 text-red-600 mr-2" />
                  )}
                  <span className="text-sm text-red-600 font-medium">
                    {item.type === 'video' ? '教学视频' : '方言词汇'}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-600 text-sm">{item.description}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 学习提示 */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-6">
        <div className="flex items-start">
          <div className="flex-shrink-0">
            <TrendingUp className="h-6 w-6 text-blue-600" />
          </div>
          <div className="ml-4">
            <h3 className="text-lg font-semibold text-blue-900 mb-2">学习小贴士</h3>
            <p className="text-blue-800 mb-4">
              建议每天学习15-30分钟，先从基础词汇开始，再逐步学习语法和对话。坚持练习发音，多听多说是掌握方言的关键！
            </p>
            <Link
              to="/profile"
              className="inline-flex items-center text-blue-600 hover:text-blue-700 font-medium"
            >
              查看学习进度 →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}