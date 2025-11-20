import { Link, useLocation } from 'react-router-dom';
import { Home, BookOpen, Video, User, Heart, Info } from 'lucide-react';
import { clsx } from 'clsx';

const navigation = [
  { name: '首页', href: '/', icon: Home },
  { name: '上海话介绍', href: '/intro', icon: Info },
  { name: '方言库', href: '/dialect', icon: BookOpen },
  { name: '教学视频', href: '/videos', icon: Video },
  { name: '个人中心', href: '/profile', icon: User },
];

export default function Sidebar() {
  const location = useLocation();

  return (
    <div className="fixed left-0 top-16 h-full w-64 bg-white shadow-sm border-r border-gray-200">
      <nav className="p-4 space-y-2">
        {navigation.map((item) => {
          const isActive = location.pathname === item.href;
          return (
            <Link
              key={item.name}
              to={item.href}
              className={clsx(
                'flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors',
                isActive
                  ? 'bg-red-50 text-red-700 border border-red-200'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-red-600'
              )}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>
    </div>
  );
}