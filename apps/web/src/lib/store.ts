import { create } from 'zustand';
import { User, DialectWord, Video, Category, UserFavorite } from './types';

// 认证状态管理
interface AuthState {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (token: string, user: User) => void;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  login: (token: string, user: User) => {
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(user));
    set({ token, user, isAuthenticated: true });
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    set({ token: null, user: null, isAuthenticated: false });
  },
  updateUser: (userData: Partial<User>) =>
    set((state) => {
      if (state.user) {
        const updatedUser = { ...state.user, ...userData };
        localStorage.setItem('user', JSON.stringify(updatedUser));
        return { user: updatedUser };
      }
      return state;
    }),
}));

// 应用状态管理
interface AppState {
  categories: Category[];
  dialectWords: DialectWord[];
  videos: Video[];
  favorites: UserFavorite[];
  searchQuery: string;
  selectedCategory: string | null;
  loading: boolean;
  error: string | null;
  
  // Actions
  setCategories: (categories: Category[]) => void;
  setDialectWords: (words: DialectWord[]) => void;
  setVideos: (videos: Video[]) => void;
  setFavorites: (favorites: UserFavorite[]) => void;
  setSearchQuery: (query: string) => void;
  setSelectedCategory: (categoryId: string | null) => void;
  setLoading: (loading: boolean) => void;
  setError: (error: string | null) => void;

  // 新增：数据获取与收藏操作（mock 优先）
  fetchCategories: () => Promise<void>;
  fetchDialectWords: () => Promise<void>;
  fetchVideos: () => Promise<void>;
  addToFavorites: (id: string, type: 'word' | 'video') => void;
  removeFromFavorites: (id: string, type: 'word' | 'video') => void;
  
  // Computed
  filteredDialectWords: () => DialectWord[];
  filteredVideos: () => Video[];
}

export const useAppStore = create<AppState>((set, get) => ({
  categories: [],
  dialectWords: [],
  videos: [],
  favorites: [],
  searchQuery: '',
  selectedCategory: null,
  loading: false,
  error: null,
  
  setCategories: (categories) => set({ categories }),
  setDialectWords: (dialectWords) => set({ dialectWords }),
  setVideos: (videos) => set({ videos }),
  setFavorites: (favorites) => set({ favorites }),
  setSearchQuery: (searchQuery) => set({ searchQuery }),
  setSelectedCategory: (selectedCategory) => set({ selectedCategory }),
  setLoading: (loading) => set({ loading }),
  setError: (error) => set({ error }),

  // 使用 mock 数据优先的获取方法
  async fetchCategories() {
    set({ loading: true, error: null });
    try {
      const now = new Date().toISOString();
      const mockCategories: Category[] = [
        { id: '1', name: '发音教程', description: '基础发音学习', createdAt: now, updatedAt: now },
        { id: '2', name: '日常对话', description: '生活场景对话', createdAt: now, updatedAt: now },
        { id: '3', name: '语法讲解', description: '语法规则说明', createdAt: now, updatedAt: now },
      ];
      set({ categories: mockCategories });
    } catch (e: any) {
      set({ error: e?.message || '获取分类失败' });
    } finally {
      set({ loading: false });
    }
  },

  async fetchDialectWords() {
    set({ loading: true, error: null });
    try {
      const categories = get().categories.length > 0 ? get().categories : (() => {
        const now = new Date().toISOString();
        return [
          { id: '1', name: '发音教程', description: '基础发音学习', createdAt: now, updatedAt: now },
          { id: '2', name: '日常对话', description: '生活场景对话', createdAt: now, updatedAt: now },
          { id: '3', name: '语法讲解', description: '语法规则说明', createdAt: now, updatedAt: now },
        ] as Category[];
      })();

      const getCat = (id: string) => categories.find(c => c.id === id)!;
      const now = new Date().toISOString();
      const mockDialectWords: DialectWord[] = [
        {
          id: '1',
          shanghainese: '侬好',
          mandarin: '你好',
          pinyin: 'nong hao',
          meaning: '问候语，表示你好的意思',
          example: '侬好，今朝天气老好额。',
          audioUrl: '',
          categoryId: '2',
          category: getCat('2'),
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
          categoryId: '2',
          category: getCat('2'),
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
          categoryId: '1',
          category: getCat('1'),
          createdAt: now,
          updatedAt: now,
        },
      ];
      set({ dialectWords: mockDialectWords });
    } catch (e: any) {
      set({ error: e?.message || '获取词汇失败' });
    } finally {
      set({ loading: false });
    }
  },

  async fetchVideos() {
    set({ loading: true, error: null });
    try {
      const categories = get().categories.length > 0 ? get().categories : (() => {
        const now = new Date().toISOString();
        return [
          { id: '1', name: '发音教程', description: '基础发音学习', createdAt: now, updatedAt: now },
          { id: '2', name: '日常对话', description: '生活场景对话', createdAt: now, updatedAt: now },
          { id: '3', name: '语法讲解', description: '语法规则说明', createdAt: now, updatedAt: now },
        ] as Category[];
      })();
      const getCat = (id: string) => categories.find(c => c.id === id)!;
      const now = new Date().toISOString();
      const mockVideos: Video[] = [
        {
          id: '1',
          title: '上海话发音基础教程',
          description: '从零开始学习上海话的基本发音规则和技巧',
          videoUrl: 'https://example.com/video1.mp4',
          thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Chinese%20teacher%20teaching%20Shanghai%20dialect%20pronunciation%20in%20modern%20classroom&image_size=landscape_16_9',
          duration: 1200,
          categoryId: '1',
          category: getCat('1'),
          createdAt: now,
          updatedAt: now,
        },
        {
          id: '2',
          title: '日常问候语学习',
          description: '学习上海话中最常用的问候语表达方式',
          videoUrl: 'https://example.com/video2.mp4',
          thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20people%20greeting%20each%20other%20in%20traditional%20style%20scene&image_size=landscape_16_9',
          duration: 800,
          categoryId: '2',
          category: getCat('2'),
          createdAt: now,
          updatedAt: now,
        },
        {
          id: '3',
          title: '上海话数字表达',
          description: '掌握上海话中数字的正确读法和用法',
          videoUrl: 'https://example.com/video3.mp4',
          thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Traditional%20Chinese%20numbers%20and%20counting%20educational%20scene&image_size=landscape_16_9',
          duration: 600,
          categoryId: '3',
          category: getCat('3'),
          createdAt: now,
          updatedAt: now,
        },
        {
          id: '4',
          title: '购物场景对话',
          description: '学习在商店购物时的上海话对话',
          videoUrl: 'https://example.com/video4.mp4',
          thumbnailUrl: 'https://trae-api-sg.mchost.guru/api/ide/v1/text_to_image?prompt=Shanghai%20traditional%20market%20shopping%20scene%20with%20vendors%20and%20customers&image_size=landscape_16_9',
          duration: 900,
          categoryId: '2',
          category: getCat('2'),
          createdAt: now,
          updatedAt: now,
        },
      ];
      set({ videos: mockVideos });
    } catch (e: any) {
      set({ error: e?.message || '获取视频失败' });
    } finally {
      set({ loading: false });
    }
  },

  addToFavorites: (id, type) => {
    const favorites = get().favorites;
    const exists = favorites.some(f => (type === 'word' ? f.dialectWordId === id : f.videoId === id));
    if (exists) return;
    const newFav: UserFavorite = {
      id: `fav-${type}-${id}`,
      userId: 'mock-user',
      dialectWordId: type === 'word' ? id : undefined,
      videoId: type === 'video' ? id : undefined,
      createdAt: new Date().toISOString(),
    };
    set({ favorites: [...favorites, newFav] });
  },

  removeFromFavorites: (id, type) => {
    const favorites = get().favorites;
    const filtered = favorites.filter(f => (type === 'word' ? f.dialectWordId !== id : f.videoId !== id));
    set({ favorites: filtered });
  },
  
  filteredDialectWords: () => {
    const { dialectWords, searchQuery, selectedCategory } = get();
    return dialectWords.filter((word) => {
      const matchesSearch = !searchQuery || 
        word.shanghainese.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.mandarin.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.pinyin?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        word.meaning?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = !selectedCategory || word.categoryId === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  },
  
  filteredVideos: () => {
    const { videos, searchQuery, selectedCategory } = get();
    return videos.filter((video) => {
      const matchesSearch = !searchQuery || 
        video.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        video.description?.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchesCategory = !selectedCategory || video.categoryId === selectedCategory;
      
      return matchesSearch && matchesCategory;
    });
  },
}));