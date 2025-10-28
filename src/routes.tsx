import Home from './pages/Home';
import PhotoAnime from './pages/PhotoAnime';
import AIComic from './pages/AIComic';
import SourceCode from './pages/SourceCode';
import type { ReactNode } from 'react';

interface RouteConfig {
  name: string;
  nameKey: string;
  path: string;
  element: ReactNode;
  visible?: boolean;
}

const routes: RouteConfig[] = [
  {
    name: '首页',
    nameKey: 'nav.home',
    path: '/',
    element: <Home />
  },
  {
    name: '照片动漫化',
    nameKey: 'nav.photoAnime',
    path: '/photo-anime',
    element: <PhotoAnime />
  },
  {
    name: 'AI漫画生成',
    nameKey: 'nav.aiComic',
    path: '/ai-comic',
    element: <AIComic />
  },
  {
    name: '源码下载',
    nameKey: 'nav.sourceCode',
    path: '/source-code',
    element: <SourceCode />
  }
];

export default routes;