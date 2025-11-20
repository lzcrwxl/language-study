import { useState, useEffect } from 'react';
import { User, Heart, BookOpen, Video, TrendingUp, Settings, Award, Calendar } from 'lucide-react';
import { useAuthStore, useAppStore } from '../lib/store';

export default function Profile() {
  const { user } = useAuthStore();
  const { favorites } = useAppStore();
  const [activeTab, setActiveTab] = useState('overview');

  // 模拟学习统计数据
  const [stats, setStats] = useState({
    totalWords: 0,
    totalVideos: 0,
    studyDays: 0,
    currentStreak: 0,
    totalProgress: 0,
  });

  useEffect(() => {
    // 模拟获取用户统计数据
    setStats({
      totalWords: 156,
      totalVideos: 23,
      studyDays: 45,
      currentStreak: 7,
      totalProgress: 68,
    });
  }, []);

  const tabs = [
    { id: 'overview', name: '概览', icon: TrendingUp },
    { id: 'favorites', name: '收藏', icon: Heart },
    { id: 'progress', name: '学习进度', icon: BookOpen },
    { id: 'achievements', name: '成就', icon: Award },
    { id: 'settings', name: '设置', icon: Settings },
  ];

  const achievements = [
    {
      id: 1,
      title: '初学者',
      description: '完成第一个词汇学习',
      icon: '🎯',
      unlocked: true,
      date: '2024-01-15',
    },
    {
      id: 2,
      title: '坚持者',
      description: '连续学习7天',
      icon: '🔥',
      unlocked: true,
      date: '2024-01-22',
    },
    {
      id: 3,
      title: '词汇达人',
      description: '学习100个词汇',
      icon: '📚',
      unlocked: true,
      date: '2024-02-01',
    },
    {
      id: 4,
      title: '视频爱好者',
      description: '观看20个教学视频',
      icon: '🎬',
      unlocked: false,
      progress: 23,
      target: 20,
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'word',
      title: '学习了"侬好"',
      time: '2小时前',
      icon: BookOpen,
    },
    {
      id: 2,
      type: 'video',
      title: '观看了"发音基础教程"',
      time: '1天前',
      icon: Video,
    },
    {
      id: 3,
      type: 'achievement',
      title: '获得"坚持者"成就',
      time: '3天前',
      icon: Award,
    },
  ];

  if (!user) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-600">请先登录查看个人资料</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* 用户信息卡片 */}
      <div className="bg-gradient-to-r from-red-500 to-orange-500 rounded-2xl p-8 text-white">
        <div className="flex items-center space-x-6">
          <div className="w-20 h-20 bg-white bg-opacity-20 rounded-full flex items-center justify-center">
            <User className="w-10 h-10" />
          </div>
          <div>
            <h1 className="text-3xl font-bold mb-2">{user.username}</h1>
            <p className="text-lg opacity-90">{user.email}</p>
            <p className="text-sm opacity-75 mt-2">
              加入时间：{new Date(user.createdAt).toLocaleDateString('zh-CN')}
            </p>
          </div>
        </div>
      </div>

      {/* 学习统计 */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
          <BookOpen className="w-8 h-8 text-blue-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.totalWords}</p>
          <p className="text-sm text-gray-600">学习词汇</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
          <Video className="w-8 h-8 text-green-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.totalVideos}</p>
          <p className="text-sm text-gray-600">观看视频</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
          <Calendar className="w-8 h-8 text-purple-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.studyDays}</p>
          <p className="text-sm text-gray-600">学习天数</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
          <TrendingUp className="w-8 h-8 text-orange-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.currentStreak}</p>
          <p className="text-sm text-gray-600">连续天数</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 text-center">
          <Award className="w-8 h-8 text-red-600 mx-auto mb-2" />
          <p className="text-2xl font-bold text-gray-900">{stats.totalProgress}%</p>
          <p className="text-sm text-gray-600">总体进度</p>
        </div>
      </div>

      {/* 标签页导航 */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200">
        <div className="border-b border-gray-200">
          <nav className="flex space-x-8 px-6">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center space-x-2 py-4 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.id
                    ? 'border-red-500 text-red-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700'
                }`}
              >
                <tab.icon className="w-4 h-4" />
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>

        <div className="p-6">
          {/* 概览标签页 */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">最近活动</h3>
                <div className="space-y-3">
                  {recentActivity.map((activity) => (
                    <div key={activity.id} className="flex items-center space-x-3 p-3 bg-gray-50 rounded-lg">
                      <activity.icon className="w-5 h-5 text-gray-600" />
                      <div className="flex-1">
                        <p className="text-sm font-medium text-gray-900">{activity.title}</p>
                        <p className="text-xs text-gray-500">{activity.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* 收藏标签页 */}
          {activeTab === 'favorites' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">我的收藏</h3>
              {favorites.length === 0 ? (
                <div className="text-center py-8">
                  <Heart className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <p className="text-gray-500">还没有收藏任何内容</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {favorites.map((favorite) => (
                    <div key={favorite.id} className="p-4 border border-gray-200 rounded-lg">
                      <div className="flex items-center space-x-2 mb-2">
                        {favorite.dialectWordId ? (
                          <BookOpen className="w-4 h-4 text-blue-600" />
                        ) : (
                          <Video className="w-4 h-4 text-green-600" />
                        )}
                        <span className="text-sm text-gray-600">
                          {favorite.dialectWordId ? '词汇' : '视频'}
                        </span>
                      </div>
                      <p className="font-medium text-gray-900">收藏项目</p>
                      <p className="text-sm text-gray-500">
                        {new Date(favorite.createdAt).toLocaleDateString('zh-CN')}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}

          {/* 学习进度标签页 */}
          {activeTab === 'progress' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">总体进度</h3>
                <div className="bg-gray-200 rounded-full h-4 mb-2">
                  <div
                    className="bg-gradient-to-r from-red-500 to-orange-500 h-4 rounded-full transition-all duration-300"
                    style={{ width: `${stats.totalProgress}%` }}
                  ></div>
                </div>
                <p className="text-sm text-gray-600">{stats.totalProgress}% 完成</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">词汇学习进度</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>基础词汇</span>
                      <span>85%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div className="bg-blue-500 h-2 rounded-full" style={{ width: '85%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>日常用语</span>
                      <span>60%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div className="bg-green-500 h-2 rounded-full" style={{ width: '60%' }}></div>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="font-medium text-gray-900">视频学习进度</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>发音教程</span>
                      <span>90%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div className="bg-purple-500 h-2 rounded-full" style={{ width: '90%' }}></div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>对话练习</span>
                      <span>45%</span>
                    </div>
                    <div className="bg-gray-200 rounded-full h-2">
                      <div className="bg-orange-500 h-2 rounded-full" style={{ width: '45%' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* 成就标签页 */}
          {activeTab === 'achievements' && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">我的成就</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    className={`p-4 rounded-lg border-2 transition-colors ${
                      achievement.unlocked
                        ? 'border-green-200 bg-green-50'
                        : 'border-gray-200 bg-gray-50'
                    }`}
                  >
                    <div className="flex items-center space-x-3 mb-2">
                      <span className="text-2xl">{achievement.icon}</span>
                      <div>
                        <h4 className={`font-medium ${
                          achievement.unlocked ? 'text-green-900' : 'text-gray-600'
                        }`}>
                          {achievement.title}
                        </h4>
                        <p className={`text-sm ${
                          achievement.unlocked ? 'text-green-700' : 'text-gray-500'
                        }`}>
                          {achievement.description}
                        </p>
                      </div>
                    </div>
                    {achievement.unlocked ? (
                      <p className="text-xs text-green-600">
                        获得时间：{achievement.date}
                      </p>
                    ) : (
                      <div className="mt-2">
                        <div className="flex justify-between text-xs text-gray-600 mb-1">
                          <span>进度</span>
                          <span>{achievement.progress}/{achievement.target}</span>
                        </div>
                        <div className="bg-gray-200 rounded-full h-2">
                          <div
                            className="bg-gray-400 h-2 rounded-full"
                            style={{ width: `${(achievement.progress! / achievement.target!) * 100}%` }}
                          ></div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* 设置标签页 */}
          {activeTab === 'settings' && (
            <div className="space-y-6">
              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">账户设置</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">邮箱通知</h4>
                      <p className="text-sm text-gray-600">接收学习提醒和更新通知</p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">学习提醒</h4>
                      <p className="text-sm text-gray-600">每日学习提醒推送</p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked
                      className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h4 className="font-medium text-gray-900">自动播放</h4>
                      <p className="text-sm text-gray-600">自动播放音频发音</p>
                    </div>
                    <input
                      type="checkbox"
                      className="w-4 h-4 text-red-600 border-gray-300 rounded focus:ring-red-500"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-lg font-semibold text-gray-900 mb-4">危险操作</h3>
                <div className="p-4 bg-red-50 border border-red-200 rounded-lg">
                  <h4 className="font-medium text-red-900 mb-2">删除账户</h4>
                  <p className="text-sm text-red-700 mb-4">
                    删除账户将永久清除您的所有学习数据，此操作不可恢复。
                  </p>
                  <button className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors">
                    删除账户
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}