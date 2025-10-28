import React, { useState } from 'react';
import { Download, Github, Code, FileText, Folder, Archive, Star, GitBranch, Users, Eye } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { useToast } from '../hooks/use-toast';

const SourceCode: React.FC = () => {
  const [isDownloading, setIsDownloading] = useState<string | null>(null);
  const { toast } = useToast();

  const projectStats = {
    stars: 1234,
    forks: 89,
    watchers: 156,
    commits: 342,
    contributors: 8,
    size: '2.5MB'
  };

  const downloadOptions = [
    {
      id: 'complete',
      title: '完整源码包',
      description: '包含所有源代码、配置文件和依赖信息',
      icon: <Archive className="w-8 h-8" />,
      size: '~2.5MB',
      format: 'ZIP',
      color: 'from-purple-500 to-pink-500',
      includes: [
        '所有 React/TypeScript 源代码',
        'Tailwind CSS 样式配置',
        'Vite 构建配置',
        'package.json 依赖文件',
        '项目文档和说明',
        'AI 接口集成代码',
        '组件库和工具函数'
      ]
    },
    {
      id: 'frontend',
      title: '前端代码',
      description: '仅包含前端 React 应用代码',
      icon: <Code className="w-8 h-8" />,
      size: '~1.8MB',
      format: 'ZIP',
      color: 'from-blue-500 to-cyan-500',
      includes: [
        'src/ 目录下所有组件',
        '页面和路由配置',
        '样式文件和主题',
        '工具函数和 API 接口',
        'React Hooks 和 Context',
        '多语言支持'
      ]
    },
    {
      id: 'components',
      title: '组件库',
      description: '可复用的 UI 组件集合',
      icon: <Folder className="w-8 h-8" />,
      size: '~800KB',
      format: 'ZIP',
      color: 'from-green-500 to-emerald-500',
      includes: [
        'UI 组件库 (shadcn/ui)',
        '动漫风格组件',
        '通用工具组件',
        '组件使用文档',
        '样式系统',
        '动画效果组件'
      ]
    },
    {
      id: 'docs',
      title: '项目文档',
      description: '开发文档和部署指南',
      icon: <FileText className="w-8 h-8" />,
      size: '~200KB',
      format: 'PDF + MD',
      color: 'from-orange-500 to-red-500',
      includes: [
        '项目架构说明',
        '开发环境配置',
        '部署指南',
        'API 接口文档',
        '组件使用指南',
        '最佳实践'
      ]
    }
  ];

  const techStack = [
    { name: 'React 18', description: '现代化前端框架' },
    { name: 'TypeScript', description: '类型安全的 JavaScript' },
    { name: 'Tailwind CSS', description: '实用优先的 CSS 框架' },
    { name: 'Vite', description: '快速的构建工具' },
    { name: 'React Router', description: '客户端路由' },
    { name: 'Lucide React', description: '美观的图标库' },
    { name: 'AI Integration', description: 'AI 服务集成' },
    { name: 'Responsive Design', description: '响应式设计' }
  ];

  const features = [
    '🎨 照片动漫化功能',
    '📚 AI 漫画生成',
    '🎭 多种动漫风格',
    '🌍 多语言支持',
    '📱 响应式设计',
    '⚡ 快速加载',
    '🔧 模块化架构',
    '🎯 TypeScript 支持'
  ];

  const handleDownload = async (optionId: string) => {
    setIsDownloading(optionId);
    
    try {
      // 模拟下载过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      const option = downloadOptions.find(opt => opt.id === optionId);
      const fileName = `dimensional-mirage-${optionId}-${new Date().toISOString().split('T')[0]}.zip`;
      
      // 创建模拟的下载内容
      const content = generateSourceCode(optionId);
      const blob = new Blob([content], { type: 'application/zip' });
      const url = URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
      
      toast({
        title: '下载成功',
        description: `${option?.title} 已开始下载`,
        variant: 'success',
      });
    } catch (error) {
      toast({
        title: '下载失败',
        description: '请稍后重试',
        variant: 'destructive',
      });
    } finally {
      setIsDownloading(null);
    }
  };

  const generateSourceCode = (optionId: string) => {
    return `
# 次元幻境 AI 动漫网站源码 - ${optionId}

## 项目简介
次元幻境是一个基于 AI 技术的动漫创作平台，通过先进的 AI 算法将现实世界转化为二次元世界。

## 下载包内容
此包包含 ${downloadOptions.find(opt => opt.id === optionId)?.title} 相关的所有文件。

## 技术栈
- React 18 + TypeScript
- Tailwind CSS
- Vite
- Lucide React Icons
- React Router DOM

## 快速开始
1. 解压下载的文件
2. 安装依赖：npm install 或 pnpm install
3. 启动开发服务器：npm run dev 或 pnpm dev
4. 打开浏览器访问 http://localhost:3000

## 项目特色
- 🎨 精美的动漫风格界面
- 🤖 AI 驱动的图像生成
- 📱 完全响应式设计
- 🌍 多语言支持
- ⚡ 快速的用户体验

## 许可证
MIT License - 您可以自由使用、修改和分发此代码

---
© 2024 次元幻境 - AI 动漫创作平台
`;
  };

  return (
    <div className="min-h-screen bg-gradient-dark py-8">
      <div className="max-w-7xl mx-auto px-4">
        {/* 头部介绍 */}
        <div className="text-center mb-12">
          <div className="flex justify-center items-center mb-6">
            <div className="p-4 bg-gradient-cyber rounded-2xl">
              <Github className="w-12 h-12 text-white" />
            </div>
          </div>
          <h1 className="text-4xl font-bold anime-gradient-text mb-4">次元幻境源码下载</h1>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto mb-8">
            开源的 AI 动漫创作平台，基于现代化技术栈构建。
            提供完整的源代码，让您可以学习、修改和部署自己的动漫创作平台。
          </p>
          
          {/* 项目统计 */}
          <div className="grid grid-cols-2 md:grid-cols-6 gap-4 max-w-4xl mx-auto">
            <div className="text-center">
              <div className="text-2xl font-bold text-cyber-purple">{projectStats.stars}</div>
              <div className="text-gray-400 text-sm flex items-center justify-center">
                <Star className="w-3 h-3 mr-1" />
                Stars
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyber-purple">{projectStats.forks}</div>
              <div className="text-gray-400 text-sm flex items-center justify-center">
                <GitBranch className="w-3 h-3 mr-1" />
                Forks
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyber-purple">{projectStats.watchers}</div>
              <div className="text-gray-400 text-sm flex items-center justify-center">
                <Eye className="w-3 h-3 mr-1" />
                Watchers
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyber-purple">{projectStats.commits}</div>
              <div className="text-gray-400 text-sm">Commits</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyber-purple">{projectStats.contributors}</div>
              <div className="text-gray-400 text-sm flex items-center justify-center">
                <Users className="w-3 h-3 mr-1" />
                Contributors
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-cyber-purple">{projectStats.size}</div>
              <div className="text-gray-400 text-sm">Size</div>
            </div>
          </div>
        </div>

        {/* 下载选项 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">选择下载包</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {downloadOptions.map((option) => (
              <Card key={option.id} className="cyber-card group hover:scale-105 transition-all duration-300">
                <CardHeader className="text-center pb-4">
                  <div className="flex justify-center mb-4">
                    <div className={`p-4 bg-gradient-to-r ${option.color} rounded-xl text-white group-hover:animate-glow`}>
                      {option.icon}
                    </div>
                  </div>
                  <CardTitle className="text-white text-xl mb-2">{option.title}</CardTitle>
                  <p className="text-gray-400 text-sm">{option.description}</p>
                  <div className="flex justify-center space-x-4 mt-3">
                    <Badge className="bg-cyber-purple/20 text-cyber-purple">
                      {option.size}
                    </Badge>
                    <Badge className="bg-cyber-purple/20 text-cyber-purple">
                      {option.format}
                    </Badge>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="text-white font-medium mb-3">包含内容：</h4>
                    <ul className="text-gray-400 text-sm space-y-2">
                      {option.includes.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-cyber-purple mr-2 mt-1">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button
                    onClick={() => handleDownload(option.id)}
                    disabled={isDownloading === option.id}
                    className="w-full cyber-button"
                  >
                    {isDownloading === option.id ? (
                      <>
                        <Download className="w-4 h-4 mr-2 animate-spin" />
                        下载中...
                      </>
                    ) : (
                      <>
                        <Download className="w-4 h-4 mr-2" />
                        下载 {option.title}
                      </>
                    )}
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 技术栈 */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          <Card className="cyber-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Code className="w-5 h-5 mr-2" />
                技术栈
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {techStack.map((tech, index) => (
                  <div key={index} className="p-3 bg-cyber-purple/10 border border-cyber-purple/30 rounded-lg">
                    <h4 className="text-white font-medium text-sm">{tech.name}</h4>
                    <p className="text-gray-400 text-xs">{tech.description}</p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="cyber-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Star className="w-5 h-5 mr-2" />
                主要特性
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-center text-gray-300 text-sm">
                    <span className="mr-2">{feature}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* 使用说明 */}
        <Card className="cyber-card">
          <CardHeader>
            <CardTitle className="text-white flex items-center">
              <FileText className="w-5 h-5 mr-2" />
              使用说明
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-cyber rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">1</span>
                </div>
                <h3 className="text-white font-medium mb-2">下载源码</h3>
                <p className="text-gray-400 text-sm">选择合适的下载包并下载到本地</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-cyber rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">2</span>
                </div>
                <h3 className="text-white font-medium mb-2">安装依赖</h3>
                <p className="text-gray-400 text-sm">运行 npm install 或 pnpm install</p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-cyber rounded-full flex items-center justify-center mx-auto mb-3">
                  <span className="text-white font-bold">3</span>
                </div>
                <h3 className="text-white font-medium mb-2">启动项目</h3>
                <p className="text-gray-400 text-sm">运行 npm run dev 开始开发</p>
              </div>
            </div>
            
            <div className="bg-cyber-purple/10 border border-cyber-purple/30 rounded-lg p-4">
              <h4 className="text-white font-medium mb-2">⚠️ 注意事项</h4>
              <ul className="text-gray-400 text-sm space-y-1">
                <li>• 需要 Node.js 16+ 环境</li>
                <li>• 推荐使用 pnpm 作为包管理器</li>
                <li>• 部分 AI 功能需要配置 API 密钥</li>
                <li>• 遵循 MIT 许可证使用</li>
              </ul>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SourceCode;
