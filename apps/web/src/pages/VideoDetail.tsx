import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Heart, Share2, Eye, Clock, Play } from 'lucide-react';
import { useAppStore } from '../lib/store';
import { Video } from '../lib/types';

export default function VideoDetail() {
  const { id } = useParams<{ id: string }>();
  const [video, setVideo] = useState<Video | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  
  const {
    videos,
    categories,
    favorites,
    addToFavorites,
    removeFromFavorites,
    updateUserProgress,
  } = useAppStore();

  useEffect(() => {
    // 模拟获取视频详情
    const mockVideo: Video = {
      id: id || '1',
      title: '上海话发音基础教程',
      description: '这是一个全面的上海话发音基础教程，适合初学者学习。我们将从最基本的声母、韵母开始，逐步学习上海话的发音规则和技巧。通过大量的实例和练习，帮助您掌握地道的上海话发音。',
      videoUrl: 'https://example.com/video.mp4',
      thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20teacher%20teaching%20Shanghai%20dialect%20pronunciation%20in%20modern%20classroom&image_size=landscape_16_9',
      duration: 1200,
      categoryId: '1',
      viewCount: 1250,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setVideo(mockVideo);
  }, [id]);

  if (!video) {
    return (
      <div className="text-center py-12">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-red-600 mx-auto"></div>
        <p className="mt-4 text-gray-600">加载中...</p>
      </div>
    );
  }

  const isFavorited = favorites.some(fav => fav.videoId === video.id);
  const category = categories.find(cat => cat.id === video.categoryId);

  const handleFavorite = () => {
    if (isFavorited) {
      removeFromFavorites(video.id, 'video');
    } else {
      addToFavorites(video.id, 'video');
    }
  };

  const handlePlay = () => {
    setIsPlaying(true);
    // 更新学习进度
    updateUserProgress(video.id, 'video', 10);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: video.title,
          text: video.description,
          url: window.location.href,
        });
      } catch (error) {
        console.log('分享失败:', error);
      }
    } else {
      // 复制链接到剪贴板
      navigator.clipboard.writeText(window.location.href);
      alert('链接已复制到剪贴板');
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
      {/* 返回按钮 */}
      <Link
        to="/videos"
        className="inline-flex items-center space-x-2 text-gray-600 hover:text-red-600 transition-colors"
      >
        <ArrowLeft className="w-5 h-5" />
        <span>返回视频列表</span>
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* 主要内容区域 */}
        <div className="lg:col-span-2 space-y-6">
          {/* 视频播放器 */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
            <div className="aspect-video bg-gray-900 relative">
              {!isPlaying ? (
                <>
                  <img
                    src={video.thumbnailUrl || 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20dialect%20learning%20video%20thumbnail&image_size=landscape_16_9'}
                    alt={video.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black bg-opacity-40 flex items-center justify-center">
                    <button
                      onClick={handlePlay}
                      className="w-20 h-20 bg-white bg-opacity-90 rounded-full flex items-center justify-center hover:bg-opacity-100 transition-all duration-300 group"
                    >
                      <Play className="w-8 h-8 text-red-600 ml-1 group-hover:scale-110 transition-transform" />
                    </button>
                  </div>
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-75 text-white text-sm px-3 py-1 rounded">
                    {formatDuration(video.duration)}
                  </div>
                </>
              ) : (
                <div className="w-full h-full flex items-center justify-center text-white">
                  <div className="text-center">
                    <Play className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-lg">视频播放器</p>
                    <p className="text-sm opacity-75 mt-2">
                      在实际应用中，这里会嵌入真实的视频播放器
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* 视频信息 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            {/* 分类标签 */}
            {category && (
              <div className="inline-block px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full mb-4">
                {category.name}
              </div>
            )}

            {/* 标题 */}
            <h1 className="text-2xl font-bold text-gray-900 mb-4">{video.title}</h1>

            {/* 统计信息和操作按钮 */}
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-6 text-sm text-gray-500">
                <div className="flex items-center space-x-1">
                  <Eye className="w-4 h-4" />
                  <span>{formatViewCount(video.viewCount || 0)} 次观看</span>
                </div>
                <div className="flex items-center space-x-1">
                  <Clock className="w-4 h-4" />
                  <span>{formatDuration(video.duration)}</span>
                </div>
              </div>

              <div className="flex items-center space-x-2">
                <button
                  onClick={handleFavorite}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-colors ${
                    isFavorited
                      ? 'bg-red-100 text-red-700'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${isFavorited ? 'fill-current' : ''}`} />
                  <span>{isFavorited ? '已收藏' : '收藏'}</span>
                </button>
                
                <button
                  onClick={handleShare}
                  className="flex items-center space-x-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition-colors"
                >
                  <Share2 className="w-4 h-4" />
                  <span>分享</span>
                </button>
              </div>
            </div>

            {/* 描述 */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-3">视频介绍</h3>
              <p className="text-gray-700 leading-relaxed">{video.description}</p>
            </div>
          </div>
        </div>

        {/* 侧边栏 */}
        <div className="space-y-6">
          {/* 学习进度 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">学习进度</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">观看进度</span>
                <span className="text-red-600 font-medium">10%</span>
              </div>
              <div className="w-full bg-gray-200 rounded-full h-2">
                <div className="bg-red-600 h-2 rounded-full" style={{ width: '10%' }}></div>
              </div>
              <p className="text-sm text-gray-500">继续观看以提高学习进度</p>
            </div>
          </div>

          {/* 相关视频推荐 */}
          <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">相关推荐</h3>
            <div className="space-y-4">
              {[
                {
                  id: '2',
                  title: '日常问候语学习',
                  thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20people%20greeting%20each%20other%20in%20traditional%20style%20scene&image_size=square',
                  duration: 800,
                  viewCount: 980,
                },
                {
                  id: '3',
                  title: '上海话数字表达',
                  thumbnail: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20numbers%20and%20counting%20educational%20scene&image_size=square',
                  duration: 600,
                  viewCount: 750,
                },
              ].map((relatedVideo) => (
                <Link
                  key={relatedVideo.id}
                  to={`/videos/${relatedVideo.id}`}
                  className="flex space-x-3 group"
                >
                  <div className="flex-shrink-0 w-20 h-14 bg-gray-200 rounded overflow-hidden">
                    <img
                      src={relatedVideo.thumbnail}
                      alt={relatedVideo.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h4 className="text-sm font-medium text-gray-900 group-hover:text-red-600 transition-colors line-clamp-2">
                      {relatedVideo.title}
                    </h4>
                    <div className="flex items-center space-x-2 mt-1 text-xs text-gray-500">
                      <span>{formatViewCount(relatedVideo.viewCount)} 观看</span>
                      <span>•</span>
                      <span>{formatDuration(relatedVideo.duration)}</span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}