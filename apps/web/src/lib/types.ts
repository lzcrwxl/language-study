// 用户相关类型
export interface User {
  id: string;
  email: string;
  username: string;
  avatar?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AuthResponse {
  access_token: string;
  user: User;
}

// 分类相关类型
export interface Category {
  id: string;
  name: string;
  description?: string;
  createdAt: string;
  updatedAt: string;
  _count?: {
    dialectWords: number;
    videos: number;
  };
}

// 方言词汇相关类型
export interface DialectWord {
  id: string;
  shanghainese: string;
  mandarin: string;
  pinyin?: string;
  meaning?: string;
  example?: string;
  audioUrl?: string;
  categoryId: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
  userProgress?: UserProgress[];
  userFavorites?: UserFavorite[];
}

// 视频相关类型
export interface Video {
  id: string;
  title: string;
  description?: string;
  videoUrl: string;
  thumbnailUrl?: string;
  duration?: number;
  categoryId: string;
  category: Category;
  createdAt: string;
  updatedAt: string;
  userProgress?: UserProgress[];
  userFavorites?: UserFavorite[];
}

// 用户进度相关类型
export interface UserProgress {
  id: string;
  userId: string;
  dialectWordId?: string;
  videoId?: string;
  isLearned?: boolean;
  isCompleted?: boolean;
  watchedDuration?: number;
  lastStudiedAt: string;
  createdAt: string;
  updatedAt: string;
  dialectWord?: DialectWord;
  video?: Video;
}

// 用户收藏相关类型
export interface UserFavorite {
  id: string;
  userId: string;
  dialectWordId?: string;
  videoId?: string;
  createdAt: string;
  dialectWord?: DialectWord;
  video?: Video;
}

// API响应类型
export interface ApiResponse<T> {
  data: T;
  message?: string;
}

// 搜索参数类型
export interface SearchParams {
  categoryId?: string;
  search?: string;
  page?: number;
  limit?: number;
}