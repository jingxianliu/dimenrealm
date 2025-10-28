import React, { useState } from 'react';
import { Wand2, Download, BookOpen, Sparkles, Star, Zap, Heart, Lightbulb, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Textarea } from '../components/ui/textarea';
import { Select } from '../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import Loading from '../components/common/Loading';
import { useToast } from '../hooks/use-toast';
import { useLanguage } from '../contexts/LanguageContext';
import api from '../utils/api';

const AIComic: React.FC = () => {
  const [prompt, setPrompt] = useState('');
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('shounen');
  const { toast } = useToast();
  const { t } = useLanguage();

  const comicStyles = [
    { 
      value: 'shounen', 
      label: t('aiComic.style.shounen'), 
      description: t('aiComic.style.shounen.desc')
    },
    { 
      value: 'shoujo', 
      label: t('aiComic.style.shoujo'), 
      description: t('aiComic.style.shoujo.desc')
    },
    { 
      value: 'seinen', 
      label: t('aiComic.style.seinen'), 
      description: t('aiComic.style.seinen.desc')
    },
    { 
      value: 'ink', 
      label: t('aiComic.style.ink'), 
      description: t('aiComic.style.ink.desc')
    },
    { 
      value: 'modern', 
      label: t('aiComic.style.modern'), 
      description: t('aiComic.style.modern.desc')
    },
  ];

  const scenarios = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: t('aiComic.scenarios.story'),
      description: t('aiComic.scenarios.story.desc'),
      examples: [
        t('aiComic.scenarios.story.example'),
        '神秘的魔法师在古老的图书馆中研究魔法书，周围漂浮着发光的符文',
        '在樱花飞舞的校园里，少女独自坐在长椅上看书'
      ],
      tips: [
        t('aiComic.tips.1'),
        t('aiComic.tips.2'),
        t('aiComic.tips.3')
      ]
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: t('aiComic.scenarios.emoji'),
      description: t('aiComic.scenarios.emoji.desc'),
      examples: [
        t('aiComic.scenarios.emoji.example'),
        '小女孩生气地鼓起脸颊，双手叉腰',
        '男孩开心地笑着，做出胜利的手势'
      ],
      tips: [
        t('aiComic.tips.2'),
        t('aiComic.tips.3'),
        t('aiComic.tips.4')
      ]
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: t('aiComic.scenarios.character'),
      description: t('aiComic.scenarios.character.desc'),
      examples: [
        t('aiComic.scenarios.character.example'),
        '身穿机甲的未来战士，背景是赛博朋克城市',
        '温柔的精灵公主，穿着花瓣制成的裙子，周围环绕着蝴蝶'
      ],
      tips: [
        t('aiComic.tips.1'),
        t('aiComic.tips.2'),
        t('aiComic.tips.4')
      ]
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: t('aiComic.scenarios.scene'),
      description: t('aiComic.scenarios.scene.desc'),
      examples: [
        t('aiComic.scenarios.scene.example'),
        '樱花飞舞的校园，阳光透过树叶洒在地面上',
        '神秘的森林深处，古老的神庙隐藏在迷雾中'
      ],
      tips: [
        t('aiComic.tips.3'),
        t('aiComic.tips.1'),
        t('aiComic.tips.4')
      ]
    }
  ];

  const creationTips = [
    {
      category: t('aiComic.tips.title'),
      tips: [
        t('aiComic.tips.1'),
        t('aiComic.tips.2'),
        t('aiComic.tips.3'),
        t('aiComic.tips.4')
      ]
    }
  ];

  const generateComic = async () => {
    if (!prompt.trim()) {
      toast({
        title: t('aiComic.description.title'),
        description: t('aiComic.prompt.placeholder'),
        variant: 'destructive',
      });
      return;
    }

    setIsGenerating(true);
    try {
      const stylePrompts = {
        shounen: '少年漫画风格，热血动感，鲜明线条，强烈对比',
        shoujo: '少女漫画风格，唯美浪漫，细腻画风，柔和色彩',
        seinen: '青年漫画风格，成熟写实，深度刻画，复杂构图',
        ink: '水墨漫画风格，中国风，意境深远，墨色渲染',
        modern: '现代漫画风格，时尚前卫，色彩丰富，创新构图',
      };

      const fullPrompt = `${stylePrompts[selectedStyle as keyof typeof stylePrompts]}，${prompt}，高质量漫画插画，专业画风，细节丰富，16:9`;

      const response = await api.generateTextToImage({
        prompt: fullPrompt,
      });

      if (response.success) {
        const taskId = response.data?.task_id;
        await pollForResult(taskId as string);
      } else {
        throw new Error(response.msg || t('error.generate'));
      }
    } catch (error) {
      console.error('生成失败:', error);
      toast({
        title: t('error.generate'),
        description: t('error.generate'),
        variant: 'destructive',
      });
    } finally {
      setIsGenerating(false);
    }
  };

  const pollForResult = async (taskId: string) => {
    const maxAttempts = 30;
    let attempts = 0;

    const checkResult = async () => {
      try {
        const response = await api.getTextToImageResult(taskId);
        
        if (response.success) {
          const data = response.data;
          if (data?.status === 'SUCCEEDED') {
            const imageUrl = data.images[0].url_base64;
            if (imageUrl && imageUrl.length > 0) {
              setGeneratedImage(imageUrl);
              toast({
                title: t('success.generate'),
                description: t('aiComic.success'),
                variant: 'success',
              });
              return;
            }
          } else if (data?.status === 'FAILED') {
            t('error.generate')        
            throw new Error(t('error.generate'));
          }
        }

        attempts++;
        if (attempts < maxAttempts) {
          setTimeout(checkResult, 2000);
        } else {
          throw new Error(t('error.timeout'));
        }
      } catch (error) {
        console.error('查询结果失败:', error);
        toast({
          title: t('error.generate'),
          description: t('error.generate'),
          variant: 'destructive',
        });
      }
    };

    checkResult();
  };

  const downloadImage = () => {
    if (generatedImage) {
      const link = document.createElement('a');
      link.href = generatedImage;
      link.download = 'comic-generated.png';
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold anime-gradient-text mb-4">{t('aiComic.title')}</h1>
          <p className="text-gray-400 text-lg">{t('aiComic.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* 输入区域 */}
          <Card className="cyber-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <BookOpen className="w-5 h-5 mr-2" />
                {t('aiComic.description.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-4">
                <label className="text-white text-sm font-medium">{t('aiComic.style.title')}</label>
                <Select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="bg-dark-bg border-cyber-purple/30 text-white"
                >
                  {comicStyles.map((style) => (
                    <option key={style.value} value={style.value}>
                      {style.label}
                    </option>
                  ))}
                </Select>
                <div className="bg-cyber-purple/10 border border-cyber-purple/30 rounded-lg p-3">
                  <p className="text-cyber-purple text-sm font-medium mb-1">{t('common.info')}：</p>
                  <p className="text-gray-300 text-sm mb-2">
                    {comicStyles.find(s => s.value === selectedStyle)?.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <label className="text-white text-sm font-medium">{t('aiComic.description.title')}</label>
                <Textarea
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                  placeholder={t('aiComic.prompt.placeholder')}
                  className="min-h-32 bg-dark-bg border-cyber-purple/30 text-white placeholder-gray-500"
                  maxLength={200}
                />
                <div className="flex justify-between items-center">
                  <p className="text-sm text-gray-500">{prompt.length}/200</p>
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-cyber-purple/30 text-gray-300 hover:text-cyber-purple"
                    onClick={() => setPrompt('')}
                  >
                    {t('btn.clear')}
                  </Button>
                </div>
              </div>

              <Button
                onClick={generateComic}
                disabled={!prompt.trim() || isGenerating}
                className="w-full cyber-button"
              >
                {isGenerating ? (
                  <Loading text={t('btn.generating')} size="sm" />
                ) : (
                  <>
                    <Wand2 className="w-4 h-4 mr-2" />
                    {t('btn.generate')}
                  </>
                )}
              </Button>
            </CardContent>
          </Card>

          {/* 结果展示 */}
          <Card className="cyber-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Wand2 className="w-5 h-5 mr-2" />
                {t('photoAnime.result.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isGenerating ? (
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <Loading text={t('aiComic.generating')} />
                    <p className="text-gray-500 text-sm mt-4">
                      {t('photoAnime.generating.time')}
                    </p>
                  </div>
                </div>
              ) : generatedImage ? (
                <div className="space-y-4">
                  <img
                    src={generatedImage}
                    alt={t('aiComic.title')}
                    className="w-full rounded-lg"
                    crossOrigin="anonymous"
                  />
                  <div className="flex space-x-2">
                    <Button onClick={downloadImage} className="flex-1 cyber-button">
                      <Download className="w-4 h-4 mr-2" />
                      {t('btn.download')}
                    </Button>
                    <Button 
                      onClick={() => {
                        setPrompt('');
                        setGeneratedImage(null);
                      }}
                      variant="outline" 
                      className="flex-1 border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-white"
                    >
                      {t('btn.regenerate')}
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="h-64 flex items-center justify-center text-gray-400">
                  <div className="text-center">
                    <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                    <p className="text-lg mb-2">{t('photoAnime.result.placeholder')}</p>
                    <p className="text-sm">{t('photoAnime.result.hint')}</p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* 应用场景详细介绍 */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white text-center mb-8">{t('photoAnime.scenarios.title')}</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {scenarios.map((scenario, index) => (
              <Card key={index} className="cyber-card">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="p-3 bg-gradient-cyber rounded-lg text-white flex-shrink-0">
                      {scenario.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg mb-2">{scenario.title}</h3>
                      <p className="text-gray-400 mb-4">{scenario.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-cyber-purple text-sm font-medium mb-2 flex items-center">
                        <Lightbulb className="w-4 h-4 mr-1" />
                        {t('aiComic.tips.title')}：
                      </p>
                      <ul className="space-y-1">
                        {scenario.tips.map((tip, idx) => (
                          <li key={idx} className="text-gray-300 text-sm flex items-start">
                            <CheckCircle className="w-3 h-3 mr-2 mt-1 text-green-500 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                    
                    <div>
                      <p className="text-cyber-purple text-sm font-medium mb-2">{t('common.info')}：</p>
                      <div className="space-y-2">
                        {scenario.examples.map((example, idx) => (
                          <div key={idx} className="bg-dark-bg/50 border border-cyber-purple/20 rounded-lg p-3">
                            <p className="text-gray-300 text-sm italic mb-2">"{example}"</p>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-cyber-purple/30 text-cyber-purple hover:bg-cyber-purple hover:text-white text-xs"
                              onClick={() => setPrompt(example)}
                            >
                              {t('btn.use.description')}
                            </Button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 创作技巧指南 */}
        <Card className="cyber-card">
          <CardContent className="p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <Sparkles className="w-5 h-5 mr-2" />
              💡 {t('aiComic.tips.title')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {creationTips.map((category, index) => (
                <div key={index}>
                  <h4 className="text-cyber-purple font-medium mb-3">{category.category}：</h4>
                  <ul className="space-y-2">
                    {category.tips.map((tip, idx) => (
                      <li key={idx} className="text-gray-400 text-sm flex items-start">
                        <Star className="w-3 h-3 mr-2 mt-1 text-yellow-500 flex-shrink-0" />
                        {tip}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default AIComic;