import { useState, useEffect } from 'react';
import { Search, Heart, Volume2, Filter } from 'lucide-react';
import { useAppStore } from '../lib/store';
import { DialectWord, Category } from '../lib/types';

export default function DialectLibrary() {
  const {
    dialectWords,
    categories,
    favorites,
    searchQuery,
    selectedCategory,
    loading,
    error,
    setSearchQuery,
    setSelectedCategory,
    addToFavorites,
    removeFromFavorites,
    fetchDialectWords,
    fetchCategories,
  } = useAppStore();

  const [localSearch, setLocalSearch] = useState(searchQuery);

  useEffect(() => {
    fetchDialectWords();
    fetchCategories();
  }, []);

  // 模拟数据（当API不可用时）
  const now = new Date().toISOString();
  const mockCategories: Category[] = [
    { id: '1', name: '问候语', description: '日常问候用语', createdAt: now, updatedAt: now },
    { id: '2', name: '日常用语', description: '生活中常用词汇', createdAt: now, updatedAt: now },
    { id: '3', name: '食物', description: '各种食物名称', createdAt: now, updatedAt: now },
  ];

  const mockDialectWords: DialectWord[] = [
    {
      id: '1',
      shanghainese: '侬好',
      mandarin: '你好',
      pinyin: 'nong hao',
      meaning: '问候语，表示你好的意思',
      example: '侬好，今朝天气老好额。',
      audioUrl: '',
      categoryId: '1',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: '2',
      shanghainese: '谢谢侬',
      mandarin: '谢谢你',
      pinyin: 'xia xia nong',
      meaning: '表示感谢',
      example: '谢谢侬帮我忙。',
      audioUrl: '',
      categoryId: '1',
      createdAt: now,
      updatedAt: now,
    },
    {
      id: '3',
      shanghainese: '吃饭',
      mandarin: '吃饭',
      pinyin: 'qie van',
      meaning: '进餐的意思',
      example: '阿拉一道去吃饭。',
      audioUrl: '',
      categoryId: '2',
      createdAt: now,
      updatedAt: now,
    },
  ];

  // 使用模拟数据或真实数据
  const displayWords = dialectWords.length > 0 ? dialectWords : mockDialectWords;
  const displayCategories = categories.length > 0 ? categories : mockCategories;

  // 过滤词汇
  const filteredWords = displayWords.filter((word) => {
    const matchesSearch = !localSearch || 
      word.shanghainese.toLowerCase().includes(localSearch.toLowerCase()) ||
      word.mandarin.toLowerCase().includes(localSearch.toLowerCase()) ||
      word.meaning.toLowerCase().includes(localSearch.toLowerCase());
    
    const matchesCategory = !selectedCategory || word.categoryId === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });

  const handleSearch = () => {
    setSearchQuery(localSearch);
  };

  const handleFavorite = (wordId: string) => {
    const isFavorited = favorites.some(fav => fav.dialectWordId === wordId);
    if (isFavorited) {
      removeFromFavorites(wordId, 'word');
    } else {
      addToFavorites(wordId, 'word');
    }
  };

  const playAudio = (audioUrl: string) => {
    if (audioUrl) {
      const audio = new Audio(audioUrl);
      audio.play().catch(console.error);
    }
  };

  return (
    <div className="space-y-6">
      {/* 页面标题 */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">方言词汇库</h1>
        <p className="text-gray-600">学习地道的上海话词汇，掌握正宗发音</p>
      </div>

      {/* 搜索和筛选 */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
        <div className="flex flex-col md:flex-row gap-4">
          {/* 搜索框 */}
          <div className="flex-1">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="搜索上海话、普通话或含义..."
                value={localSearch}
                onChange={(e) => setLocalSearch(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* 分类筛选 */}
          <div className="flex items-center space-x-4">
            <Filter className="text-gray-400 w-5 h-5" />
            <select
              value={selectedCategory || ''}
              onChange={(e) => setSelectedCategory(e.target.value || null)}
              className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
            >
              <option value="">所有分类</option>
              {displayCategories.map((category) => (
                <option key={category.id} value={category.id}>
                  {category.name}
                </option>
              ))}
            </select>
          </div>

          <button
            onClick={handleSearch}
            className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
          >
            搜索
          </button>
        </div>
      </div>

      {/* 词汇列表 */}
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
          {filteredWords.map((word) => {
            const isFavorited = favorites.some(fav => fav.dialectWordId === word.id);
            const category = displayCategories.find(cat => cat.id === word.categoryId);
            
            return (
              <div
                key={word.id}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
              >
                {/* 分类标签 */}
                {category && (
                  <div className="inline-block px-3 py-1 bg-red-100 text-red-700 text-sm rounded-full mb-4">
                    {category.name}
                  </div>
                )}

                {/* 词汇内容 */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900">{word.shanghainese}</h3>
                    <div className="flex items-center space-x-2">
                      {word.audioUrl && (
                        <button
                          onClick={() => playAudio(word.audioUrl!)}
                          className="p-2 text-gray-400 hover:text-red-600 transition-colors"
                        >
                          <Volume2 className="w-5 h-5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleFavorite(word.id)}
                        className={`p-2 transition-colors ${
                          isFavorited ? 'text-red-600' : 'text-gray-400 hover:text-red-600'
                        }`}
                      >
                        <Heart className={`w-5 h-5 ${isFavorited ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-gray-700">
                      <span className="font-medium">普通话：</span>{word.mandarin}
                    </p>
                    {word.pinyin && (
                      <p className="text-gray-700">
                        <span className="font-medium">拼音：</span>{word.pinyin}
                      </p>
                    )}
                    <p className="text-gray-700">
                      <span className="font-medium">含义：</span>{word.meaning}
                    </p>
                    {word.example && (
                      <div className="mt-4 p-3 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600 font-medium mb-1">例句：</p>
                        <p className="text-gray-800">{word.example}</p>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {filteredWords.length === 0 && !loading && (
        <div className="text-center py-12">
          <p className="text-gray-600">没有找到匹配的词汇</p>
        </div>
      )}
    </div>
  );
}