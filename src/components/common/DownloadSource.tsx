import React, { useState } from 'react';
import { Download, Github, Code, FileText, Folder, Archive } from 'lucide-react';
import { Button } from '../ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../ui/card';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '../ui/dialog';
import { useToast } from '../../hooks/use-toast';

const DownloadSource: React.FC = () => {
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const { toast } = useToast();

  const downloadOptions = [
    {
      id: 'complete',
      title: '完整源码包',
      description: '包含所有源代码、配置文件和依赖信息',
      icon: <Archive className="w-6 h-6" />,
      size: '~2.5MB',
      format: 'ZIP',
      includes: [
        '所有 React/TypeScript 源代码',
        'Tailwind CSS 样式配置',
        'Vite 构建配置',
        'package.json 依赖文件',
        '项目文档和说明'
      ]
    },
    {
      id: 'frontend',
      title: '前端代码',
      description: '仅包含前端 React 应用代码',
      icon: <Code className="w-6 h-6" />,
      size: '~1.8MB',
      format: 'ZIP',
      includes: [
        'src/ 目录下所有组件',
        '页面和路由配置',
        '样式文件',
        '工具函数和 API 接口'
      ]
    },
    {
      id: 'components',
      title: '组件库',
      description: '可复用的 UI 组件集合',
      icon: <Folder className="w-6 h-6" />,
      size: '~800KB',
      format: 'ZIP',
      includes: [
        'UI 组件库',
        '动漫风格组件',
        '通用工具组件',
        '组件使用文档'
      ]
    },
    {
      id: 'docs',
      title: '项目文档',
      description: '开发文档和部署指南',
      icon: <FileText className="w-6 h-6" />,
      size: '~200KB',
      format: 'PDF + MD',
      includes: [
        '项目架构说明',
        '开发环境配置',
        '部署指南',
        'API 接口文档'
      ]
    }
  ];

  const handleDownload = async (optionId: string) => {
    setIsDownloading(true);
    
    try {
      // 模拟下载过程
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 创建下载链接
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
      
      setIsDialogOpen(false);
    } catch (error) {
      toast({
        title: '下载失败',
        description: '请稍后重试',
        variant: 'destructive',
      });
    } finally {
      setIsDownloading(false);
    }
  };

  const generateSourceCode = (optionId: string) => {
    console.log(optionId)
    // 根据选择的选项生成相应的源码内容
    const baseContent = `
# 次元幻境 AI 动漫网站源码

## 项目简介
次元幻境是一个基于 AI 技术的动漫创作平台，通过先进的 AI 算法将现实世界转化为二次元世界。

## 技术栈
- React 18 + TypeScript
- Tailwind CSS
- Vite
- Lucide React Icons
- React Router DOM

## 主要功能
1. 照片动漫化 - 将真实照片转换为动漫风格
2. AI 漫画生成 - 通过文字描述生成漫画插图
3. 风格广场 - 丰富的动漫风格模板
4. 作品展示 - 用户作品分享平台

## 快速开始

### 安装依赖
\`\`\`bash
npm install
# 或
pnpm install
\`\`\`

### 开发环境
\`\`\`bash
npm run dev
# 或
pnpm dev
\`\`\`

### 构建生产版本
\`\`\`bash
npm run build
# 或
pnpm build
\`\`\`

## 项目结构
\`\`\`
src/
├── components/          # 组件目录
│   ├── common/         # 通用组件
│   ├── features/       # 功能组件
│   ├── layout/         # 布局组件
│   └── ui/            # UI 组件库
├── pages/              # 页面组件
├── contexts/           # React Context
├── hooks/              # 自定义 Hooks
├── utils/              # 工具函数
├── types/              # TypeScript 类型定义
└── styles/             # 样式文件
\`\`\`

## 环境变量配置
创建 \`.env\` 文件并配置以下变量：
\`\`\`
VITE_API_BASE_URL=
VITE_APP_ID=your-app-id
VITE_API_ENV=production
\`\`\`

## 部署说明
1. 构建项目：\`npm run build\`
2. 将 \`dist\` 目录部署到静态文件服务器
3. 配置服务器支持 SPA 路由

## 开发指南

### 组件开发
- 使用 TypeScript 进行类型安全开发
- 遵循 React Hooks 最佳实践
- 使用 Tailwind CSS 进行样式开发

### 代码规范
- 使用 ESLint 进行代码检查
- 遵循 React 组件命名规范
- 保持代码简洁和可维护性

## API 集成
项目集成了以下 AI 服务：
- AI 作画生成接口
- 图像识别接口
- 多模态大模型接口

## 许可证
MIT License

## 联系方式
如有问题请联系开发团队。

---
© 2024 次元幻境 - AI 动漫创作平台
`;

    return baseContent;
  };

  return (
    <>
      <Button
        onClick={() => setIsDialogOpen(true)}
        className="cyber-button"
      >
        <Download className="w-4 h-4 mr-2" />
        下载源码
      </Button>

      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="max-w-4xl bg-dark-bg border border-cyber-purple/30">
          <DialogHeader>
            <DialogTitle className="text-white flex items-center">
              <Github className="w-5 h-5 mr-2" />
              次元幻境源码下载
            </DialogTitle>
          </DialogHeader>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
            {downloadOptions.map((option) => (
              <Card key={option.id} className="cyber-card">
                <CardHeader className="pb-3">
                  <CardTitle className="text-white flex items-center text-lg">
                    <div className="p-2 bg-gradient-cyber rounded-lg mr-3">
                      {option.icon}
                    </div>
                    {option.title}
                  </CardTitle>
                  <p className="text-gray-400 text-sm">{option.description}</p>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-500">大小: {option.size}</span>
                    <span className="text-gray-500">格式: {option.format}</span>
                  </div>
                  
                  <div>
                    <h4 className="text-white font-medium mb-2">包含内容：</h4>
                    <ul className="text-gray-400 text-sm space-y-1">
                      {option.includes.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="text-cyber-purple mr-2">•</span>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <Button
                    onClick={() => handleDownload(option.id)}
                    disabled={isDownloading}
                    className="w-full cyber-button"
                  >
                    {isDownloading ? (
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
          
          <div className="mt-6 p-4 bg-cyber-purple/10 border border-cyber-purple/30 rounded-lg">
            <h4 className="text-white font-medium mb-2 flex items-center">
              <Github className="w-4 h-4 mr-2" />
              开源信息
            </h4>
            <p className="text-gray-400 text-sm mb-3">
              次元幻境是一个开源项目，遵循 MIT 许可证。您可以自由使用、修改和分发代码。
            </p>
            <div className="flex flex-wrap gap-2">
              <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">React 18</span>
              <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">TypeScript</span>
              <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">Tailwind CSS</span>
              <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">Vite</span>
              <span className="px-2 py-1 bg-gray-700 text-gray-300 text-xs rounded">AI Integration</span>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default DownloadSource;