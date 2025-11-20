import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play, Heart, Clock, Eye, Filter } from 'lucide-react';
import { useAppStore } from '../lib/store';
import { Video, Category } from '../lib/types';

export default function Videos() {
  const {
    videos,
    categories,
    favorites,
    selectedCategory,
    loading,
    error,
    setSelectedCategory,
    addToFavorites,
    removeFromFavorites,
    fetchVideos,
    fetchCategories,
  } = useAppStore();

  useEffect(() => {
    fetchVideos();
    fetchCategories();
  }, []);

  // 模拟数据（当API不可用时）
  const mockVideos: Video[] = [
    {
      id: '1',
      title: '上海话发音基础教程',
      description: '从零开始学习上海话的基本发音规则和技巧',
      videoUrl: 'https://example.com/video1.mp4',
      thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20teacher%20teaching%20Shanghai%20dialect%20pronunciation%20in%20modern%20classroom&image_size=landscape_16_9',
      duration: 1200,
      categoryId: '1',
      viewCount: 1250,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '2',
      title: '日常问候语学习',
      description: '学习上海话中最常用的问候语表达方式',
      videoUrl: 'https://example.com/video2.mp4',
      thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20people%20greeting%20each%20other%20in%20traditional%20style%20scene&image_size=landscape_16_9',
      duration: 800,
      categoryId: '2',
      viewCount: 980,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '3',
      title: '上海话数字表达',
      description: '掌握上海话中数字的正确读法和用法',
      videoUrl: 'https://example.com/video3.mp4',
      thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20numbers%20and%20counting%20educational%20scene&image_size=landscape_16_9',
      duration: 600,
      categoryId: '3',
      viewCount: 750,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: '4',
      title: '购物场景对话',
      description: '学习在商店购物时的上海话对话',
      videoUrl: 'https://example.com/video4.mp4',
      thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20traditional%20market%20shopping%20scene%20with%20vendors%20and%20customers&image_size=landscape_16_9',
      duration: 900,
      categoryId: '2',
      viewCount: 1100,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
  ];

  const mockCategories: Category[] = [
    { id: '1', name: '发音教程', description: '基础发音学习', createdAt: new Date(), updatedAt: new Date() },
    { id: '2', name: '日常对话', description: '生活场景对话', createdAt: new Date(), updatedAt: new Date() },
    { id: '3', name: '语法讲解', description: '语法规则说明', createdAt: new Date(), updatedAt: new Date() },
  ];

  // 使用模拟数据或真实数据
  const displayVideos = videos.length > 0 ? videos : mockVideos;
  const displayCategories = categories.length > 0 ? categories : mockCategories;

  // 过滤视频
  const filteredVideos = displayVideos.filter((video) => {
    return !selectedCategory || video.categoryId === selectedCategory;
  });

  const handleFavorite = (videoId: string) => {
    const isFavorited = favorites.some(fav => fav.videoId === videoId);
    if (isFavorited) {
      removeFromFavorites(videoId, 'video');
    } else {
      addToFavorites(videoId, 'video');
    }
  };

  const formatDuration = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes}:${remainingSeconds.toString().padStart(2, '0')}`;
  };

  const formatViewCount = (count: number) => {
    if (count >= 1000) {
      return `${(count / 1000).toFixed(1)}k`;
    }
    return count.toString();
  };

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">教学视频</h1>
        <p className="text-gray-600">通过视频学习，掌握地道的上海话发音和表达</p>
      </div>

      {/* 分类筛选 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex items-center space-x-4">
          <Filter className="text-gray-400 w-5 h-5" />
          <div className="flex flex-wrap gap-2">
            <button
              onClick={() => setSelectedCategory(null)}
              className={`px-4 py-2 rounded-full transition-colors ${
                !selectedCategory
                  ? 'bg-red-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              全部
            </button>
            {displayCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-full transition-colors ${
                  selectedCategory === category.id
                    ? 'bg-red-600 text-white'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category.name}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 视频列表 */}
      {loading ? (
        <div className="text-center py-12">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">加载中...</p>
        </div>
      ) : error ? (
        <div className="text-center py-12">
          <p className="text-red-600 mb-4">加载失败: {error}</p>
          <p className="text-gray-600">正在显示示例数据</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredVideos.map((video) => {
            const isFavorited = favorites.some(fav => fav.videoId === video.id);
            const category = displayCategories.find(cat => cat.id === video.categoryId);
            
            return (
              <div
                key={video.id}
                className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-md transition-shadow group"
              >
                {/* 视频缩略图 */}
                <Link to={`/videos/${video.id}`} className="block relative">
                  <div className="aspect-video bg-gray-200 overflow-hidden">
                    <img
                      src={video.thumbnailUrl || 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20dialect%20learning%20video%20thumbnail&image_size=landscape_16_9'}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  
                  {/* 播放按钮覆盖层 */}
                  <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-30 transition-all duration-300 flex items-center justify-center">
                    <div className="w-16 h-16 bg-white bg-opacity-90 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <Play className="w-6 h-6 text-red-600 ml-1" />
                    </div>
                  </div>

                  {/* 时长标签 */}
                  <div className="absolute bottom-2 right-2 bg-black bg-opacity-75 text-white text-sm px-2 py-1 rounded">
                    {formatDuration(video.duration)}
                  </div>
                </Link>

                {/* 视频信息 */}
                <div className="p-6">
                  {/* 分类标签 */}
                  {category && (
                    <div className="inline-block px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full mb-3">
                      {category.name}
                    </div>
                  )}

                  {/* 标题和描述 */}
                  <Link to={`/videos/${video.id}`}>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2 group-hover:text-red-600 transition-colors line-clamp-2">
                      {video.title}
                    </h3>
                  </Link>
                  
                  <p className="text-gray-600 text-sm mb-4 line-clamp-2">
                    {video.description}
                  </p>

                  {/* 底部信息 */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4 text-sm text-gray-500">
                      <div className="flex items-center space-x-1">
                        <Eye className="w-4 h-4" />
                        <span>{formatViewCount(video.viewCount || 0)}</span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <Clock className="w-4 h-4" />
                        <span>{formatDuration(video.duration)}</span>
                      </div>
                    </div>

                    <button
                      onClick={() => handleFavorite(video.id)}
                      className={`p-2 transition-colors ${
                        isFavorited ? 'text-red-600' : 'text-gray-400 hover:text-red-600'
                      }`}
                    >
                      <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filteredVideos.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-600">该分类下暂无视频</p>
        </div>
      )}
    </div>
  );
}