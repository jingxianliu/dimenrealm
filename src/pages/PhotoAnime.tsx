import React, { useState, useRef } from 'react';
import { Upload, Download, Sparkles, Image as ImageIcon, Users, Camera, Heart, Palette, Star, CheckCircle } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Select } from '../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import Loading from '../components/common/Loading';
import { useToast } from '../hooks/use-toast';
import { useLanguage } from '../contexts/LanguageContext';
import api from '../utils/api';

const PhotoAnime: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [selectedImageFile, setSelectedImageFile] = useState<File | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [selectedStyle, setSelectedStyle] = useState('japanese');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();
  const { t } = useLanguage();
  const styles = [
    { value: 'japanese', label: t('photoAnime.style.japanese'), description: t('photoAnime.style.japanese.desc') },
    { value: 'shounen', label: t('photoAnime.style.shounen'), description: t('photoAnime.style.shounen.desc') },
    { value: 'kawaii', label: t('photoAnime.style.kawaii'), description: t('photoAnime.style.kawaii.desc') },
    { value: 'cyberpunk', label: t('photoAnime.style.cyberpunk'), description: t('photoAnime.style.cyberpunk.desc') },
    { value: 'fantasy', label: t('photoAnime.style.fantasy'), description: t('photoAnime.style.fantasy.desc') },
  ];

  const useCases = [
    {
      icon: <Users className="w-6 h-6" />,
      title: t('photoAnime.scenarios.social'),
      description: t('photoAnime.scenarios.social.desc'),
      tips: [
        t('photoAnime.scenarios.social.tip'),
        t('photoAnime.tips.2'),
        t('photoAnime.tips.3')
      ],
      examples: [t('photoAnime.scenarios.social.tip'), t('photoAnime.tips.2'), t('photoAnime.tips.3')]
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: t('photoAnime.scenarios.pet'),
      description: t('photoAnime.scenarios.pet.desc'),
      tips: [
        t('photoAnime.scenarios.pet.tip'),
        t('photoAnime.tips.1'),
        t('photoAnime.tips.4')
      ],
      examples: [t('photoAnime.scenarios.pet.tip'), t('photoAnime.tips.1'), t('photoAnime.tips.4')]
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: t('photoAnime.scenarios.couple'),
      description: t('photoAnime.scenarios.couple.desc'),
      tips: [
        t('photoAnime.scenarios.couple.tip'),
        t('photoAnime.tips.3'),
        t('photoAnime.tips.1')
      ],
      examples: [t('photoAnime.scenarios.couple.tip'), t('photoAnime.tips.3'), t('photoAnime.tips.1')]
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: t('photoAnime.scenarios.art'),
      description: t('photoAnime.scenarios.art.desc'),
      tips: [
        t('photoAnime.scenarios.art.tip'),
        t('photoAnime.tips.4'),
        t('photoAnime.tips.1')
      ],
      examples: [t('photoAnime.scenarios.art.tip'), t('photoAnime.tips.4'), t('photoAnime.tips.1')]
    }
  ];

  const handleImageUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 10 * 1024 * 1024) {
        toast({
          title: t('error.fileSize'),
          description: t('error.fileSize'),
          variant: 'destructive',
        });
        return;
      }
      const reader = new FileReader();
      reader.onload = (e) => {
        setSelectedImage(e.target?.result as string);
        setSelectedImageFile(file)
        setGeneratedImage(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const generateAnimeImage = async () => {
    if (!selectedImage || !selectedImageFile) {
      toast({
        title: t('photoAnime.upload.title'),
        description: t('photoAnime.upload.hint'),
        variant: 'destructive',
      });
      return;
    }

    setIsGenerating(true);
    try {
      const cartoonType = {
                'japanese': 3,
                'shounen': 0,
                'kawaii': 7,
                'cyberpunk': 4,
                'fantasy': 1,
              }
              
      const response = await api.generateImage({
        cartoon_type: cartoonType[selectedStyle as keyof typeof cartoonType],
        image: selectedImageFile,
      });

      if (response.success) {
        const taskId = response.data?.requestId;
        await pollForResult(taskId as string);
      } else {
        throw new Error(response.msg || t('error.generate'));
      }
    } catch (error) {
      console.error('生成失败:', error);
      t('error.generate')
    } finally {
      setIsGenerating(false);
    }
  };

  const pollForResult = async (taskId: string) => {
    const maxAttempts = 30;
    let attempts = 0;

    const checkResult = async () => {
      try {
        const response = await api.getImageResult(taskId);
        
        if (response.success) {
          const data = response.data;
          
          if (data?.status === 'PROCESS_SUCCESS') {
            debugger
            const imageUrl = data.result;
            if (imageUrl && imageUrl.length > 0) {
              setGeneratedImage(imageUrl);
              toast({
                title: t('success.generate'),
                description: t('photoAnime.success'),
                variant: 'success',
              });
              return;
            }
          } else if (data?.status === 'FAILED') {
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
      link.download = 'anime-generated.png';
      link.click();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-dark py-8">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold anime-gradient-text mb-4">{t('photoAnime.title')}</h1>
          <p className="text-gray-400 text-lg">{t('photoAnime.subtitle')}</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* 上传区域 */}
          <Card className="cyber-card">
            <CardHeader>
              <CardTitle className="text-white flex items-center">
                <Upload className="w-5 h-5 mr-2" />
                {t('photoAnime.upload.title')}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div
                className="border-2 border-dashed border-cyber-purple/50 rounded-lg p-8 text-center cursor-pointer hover:border-cyber-purple transition-colors"
                onClick={() => fileInputRef.current?.click()}
              >
                {selectedImage ? (
                  <img
                    src={selectedImage}
                    alt={t('photoAnime.upload.title')}
                    className="max-w-full max-h-64 mx-auto rounded-lg"
                    crossOrigin="anonymous"
                  />
                ) : (
                  <div className="space-y-4">
                    <ImageIcon className="w-12 h-12 text-gray-400 mx-auto" />
                    <div>
                      <p className="text-gray-300 text-lg">{t('photoAnime.upload.hint')}</p>
                      <p className="text-sm text-gray-500 mt-2">{t('photoAnime.upload.format')}</p>
                    </div>
                  </div>
                )}
              </div>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />

              <div className="space-y-4">
                <label className="text-white text-sm font-medium">{t('photoAnime.style.title')}</label>
                <Select
                  value={selectedStyle}
                  onChange={(e) => setSelectedStyle(e.target.value)}
                  className="bg-dark-bg border-cyber-purple/30 text-white"
                >
                  {styles.map((style) => (
                    <option key={style.value} value={style.value}>
                      {style.label}
                    </option>
                  ))}
                </Select>
                <div className="bg-cyber-purple/10 border border-cyber-purple/30 rounded-lg p-3">
                  <p className="text-cyber-purple text-sm font-medium mb-1">{t('common.info')}：</p>
                  <p className="text-gray-300 text-sm">
                    {styles.find(s => s.value === selectedStyle)?.description}
                  </p>
                </div>
              </div>

              <Button
                onClick={generateAnimeImage}
                disabled={!selectedImage || isGenerating}
                className="w-full cyber-button"
              >
                {isGenerating ? (
                  <Loading text={t('btn.generating')} size="sm" />
                ) : (
                  <>
                    <Sparkles className="w-4 h-4 mr-2" />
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
                <Sparkles className="w-5 h-5 mr-2" />
                {t('photoAnime.result.title')}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {isGenerating ? (
                <div className="h-64 flex items-center justify-center">
                  <div className="text-center">
                    <Loading text={t('photoAnime.generating')} />
                    <p className="text-gray-500 text-sm mt-4">
                      {t('photoAnime.generating.time')}
                    </p>
                  </div>
                </div>
              ) : generatedImage ? (
                <div className="space-y-4">
                  <img
                    src={generatedImage}
                    alt={t('photoAnime.result.title')}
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
                        setSelectedImage(null);
                        setGeneratedImage(null);
                        setSelectedImageFile(null);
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
                    <ImageIcon className="w-12 h-12 mx-auto mb-4 opacity-50" />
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
            {useCases.map((useCase, index) => (
              <Card key={index} className="cyber-card">
                <CardContent className="p-6">
                  <div className="flex items-start space-x-4 mb-4">
                    <div className="p-3 bg-gradient-cyber rounded-lg text-white flex-shrink-0">
                      {useCase.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="text-white font-semibold text-lg mb-2">{useCase.title}</h3>
                      <p className="text-gray-400 mb-4">{useCase.description}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <div>
                      <p className="text-cyber-purple text-sm font-medium mb-2 flex items-center">
                        <Star className="w-4 h-4 mr-1" />
                        {t('photoAnime.tips.title')}：
                      </p>
                      <ul className="space-y-1">
                        {useCase.tips.map((tip, idx) => (
                          <li key={idx} className="text-gray-300 text-sm flex items-start">
                            <CheckCircle className="w-3 h-3 mr-2 mt-1 text-green-500 flex-shrink-0" />
                            {tip}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* 使用提示 */}
        <Card className="cyber-card">
          <CardContent className="p-6">
            <h3 className="text-white font-semibold mb-4 flex items-center">
              <Sparkles className="w-5 h-5 mr-2" />
              💡 {t('photoAnime.tips.title')}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <h4 className="text-cyber-purple font-medium mb-2">{t('photoAnime.upload.format')}：</h4>
                <ul className="text-gray-400 space-y-1 text-sm">
                  <li>• {t('photoAnime.tips.1')}</li>
                  <li>• {t('photoAnime.tips.2')}</li>
                  <li>• {t('photoAnime.tips.3')}</li>
                  <li>• {t('photoAnime.tips.4')}</li>
                </ul>
              </div>
              <div>
                <h4 className="text-cyber-purple font-medium mb-2">{t('photoAnime.upload.tip')}：</h4>
                <ul className="text-gray-400 space-y-1 text-sm">
                  <li>• {t('photoAnime.tips.1')}</li>
                  <li>• {t('photoAnime.tips.2')}</li>
                  <li>• {t('photoAnime.tips.3')}</li>
                  <li>• {t('photoAnime.tips.4')}</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PhotoAnime;