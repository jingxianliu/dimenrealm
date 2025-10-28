import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Image, BookOpen, ArrowRight, Star, Users, Camera, Heart, Palette, Zap, Wand2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { useLanguage } from '../contexts/LanguageContext';

const Home: React.FC = () => {
  const { t } = useLanguage();

  const features = [
    {
      icon: <Image className="w-8 h-8" />,
      title: t('features.photoAnime.title'),
      description: t('features.photoAnime.desc'),
      link: '/photo-anime',
      color: 'from-pink-500 to-purple-600',
    },
    {
      icon: <BookOpen className="w-8 h-8" />,
      title: t('features.aiComic.title'),
      description: t('features.aiComic.desc'),
      link: '/ai-comic',
      color: 'from-blue-500 to-cyan-600',
    },
  ];

  const photoUseCases = [
    {
      icon: <Users className="w-6 h-6" />,
      title: t('usecases.social.title'),
      description: t('usecases.social.desc'),
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=200&fit=crop',
      link: '/photo-anime'
    },
    {
      icon: <Camera className="w-6 h-6" />,
      title: t('usecases.pet.title'),
      description: t('usecases.pet.desc'),
      image: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?w=300&h=200&fit=crop',
      link: '/photo-anime'
    },
    {
      icon: <Palette className="w-6 h-6" />,
      title: t('usecases.content.title'),
      description: t('usecases.content.desc'),
      image: 'https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=300&h=200&fit=crop',
      link: '/photo-anime'
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: t('usecases.couple.title'),
      description: t('usecases.couple.desc'),
      image: '/assets/images/comic-generated.png?w=300&h=200&fit=crop',
      link: '/photo-anime'
    },
  ];

  const comicScenarios = [
    {
      icon: <BookOpen className="w-6 h-6" />,
      title: t('comic.story.title'),
      description: t('comic.story.desc'),
      example: t('comic.story.example'),
      image: '/assets/images/photo2.png?w=300&h=200&fit=crop',
      link: '/ai-comic'
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: t('comic.emoji.title'),
      description: t('comic.emoji.desc'),
      example: t('comic.emoji.example'),
      image: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?w=300&h=200&fit=crop',
      link: '/ai-comic'
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: t('comic.character.title'),
      description: t('comic.character.desc'),
      example: t('comic.character.example'),
      image: '/assets/images/comic-generated-2.png?w=300&h=200&fit=crop',
      link: '/ai-comic'
    },
    {
      icon: <Wand2 className="w-6 h-6" />,
      title: t('comic.scene.title'),
      description: t('comic.scene.desc'),
      example: t('comic.scene.example'),
      image: '/assets/images/comic-generated-3.png?w=300&h=200&fit=crop?w=300&h=200&fit=crop',
      link: '/ai-comic'
    },
  ];

  const stats = [
    { number: '100万+', label: t('stats.users') },
    { number: '50+', label: t('stats.styles') },
    { number: '99.9%', label: t('stats.satisfaction') },
    { number: '24/7', label: t('stats.service') },
  ];

  return (
    <div className="min-h-screen bg-gradient-dark">
      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <h1 className="text-5xl md:text-7xl font-bold anime-gradient-text mb-6 floating-element">
              {t('home.hero.title')}
            </h1>
            <p className="text-xl md:text-2xl text-gray-300 mb-8 max-w-3xl mx-auto">
              {t('home.hero.subtitle')}
              <br />
              <span className="anime-gradient-text">{t('home.hero.description')}</span>
            </p>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Link to="/photo-anime">
              <Button className="cyber-button text-lg px-8 py-4">
                <Sparkles className="w-5 h-5 mr-2" />
                {t('home.cta.start')}
              </Button>
            </Link>
            <Link to="/ai-comic">
              <Button variant="outline" className="text-lg px-8 py-4 border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-white">
                {t('home.cta.comic')}
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
          </div>

          {/* 统计数据 */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <Card key={index} className="cyber-card text-center">
                <CardContent className="p-6">
                  <div className="text-3xl md:text-4xl font-bold anime-gradient-text mb-2">
                    {stat.number}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">{t('features.title')}</h2>
            <p className="text-gray-400 text-lg">{t('features.subtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            {features.map((feature, index) => (
              <Link key={index} to={feature.link}>
                <Card className="cyber-card h-full group cursor-pointer">
                  <CardHeader className="text-center">
                    <div className="flex justify-center mb-6">
                      <div className={`p-6 bg-gradient-to-r ${feature.color} rounded-xl text-white group-hover:animate-glow shadow-lg`}>
                        {feature.icon}
                      </div>
                    </div>
                    <CardTitle className="text-white text-2xl">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-gray-400 text-center text-lg">{feature.description}</p>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 照片动漫化应用场景 */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">{t('usecases.photo.title')}</h2>
            <p className="text-gray-400 text-lg">{t('usecases.photo.subtitle')}</p>
          </div>
          
          <div className="space-y-8">
            {photoUseCases.map((useCase, index) => (
              <Link key={index} to={useCase.link}>
                <Card className={`cyber-card group cursor-pointer transition-all duration-500 hover:scale-105`}>
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} items-center gap-8`}>
                    <div className="md:w-1/2">
                      <img
                        src={useCase.image}
                        alt={useCase.title}
                        className="w-full h-64 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                        crossOrigin="anonymous"
                      />
                    </div>
                    <div className="md:w-1/2 p-6">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="p-3 bg-cyber-purple rounded-lg text-white flex-shrink-0">
                          {useCase.icon}
                        </div>
                        <div>
                          <h3 className="text-white font-semibold text-xl mb-2">{useCase.title}</h3>
                          <p className="text-gray-400 mb-4">{useCase.description}</p>
                        </div>
                      </div>
                      <div className="mt-4">
                        <Button variant="outline" className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-white">
                          {t('showcase.click')}
                          <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/photo-anime">
              <Button className="cyber-button text-lg px-8 py-4">
                <Image className="w-5 h-5 mr-2" />
                {t('btn.experience')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* AI漫画生成应用场景 */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">{t('comic.scenarios.title')}</h2>
            <p className="text-gray-400 text-lg">{t('comic.scenarios.subtitle')}</p>
          </div>
          
          <div className="space-y-8">
            {comicScenarios.map((scenario, index) => (
              <Link key={index} to={scenario.link}>
                <Card className={`cyber-card group cursor-pointer transition-all duration-500 hover:scale-105`}>
                  <div className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row-reverse' : 'md:flex-row'} items-center gap-8`}>
                    <div className="md:w-1/3">
                      <img
                        src={scenario.image}
                        alt={scenario.title}
                        className="w-full h-48 object-cover rounded-lg group-hover:scale-105 transition-transform duration-300"
                        crossOrigin="anonymous"
                      />
                    </div>
                    <div className="md:w-2/3 p-6">
                      <div className="flex items-start space-x-4 mb-4">
                        <div className="p-3 bg-gradient-cyber rounded-lg text-white flex-shrink-0">
                          {scenario.icon}
                        </div>
                        <div className="flex-1">
                          <h3 className="text-white font-semibold text-xl mb-2">{scenario.title}</h3>
                          <p className="text-gray-400 mb-4">{scenario.description}</p>
                        </div>
                      </div>
                      <div className="bg-cyber-purple/10 border border-cyber-purple/30 rounded-lg p-4">
                        <p className="text-cyber-purple text-sm font-medium mb-2">{t('common.info')}：</p>
                        <p className="text-gray-300 text-sm italic mb-3">"{scenario.example}"</p>
                        <Button size="sm" variant="outline" className="border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-white">
                          {t('btn.use.description')}
                        </Button>
                      </div>
                    </div>
                  </div>
                </Card>
              </Link>
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/ai-comic">
              <Button className="cyber-button text-lg px-8 py-4">
                <BookOpen className="w-5 h-5 mr-2" />
                {t('btn.start.comic')}
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Showcase Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">{t('showcase.title')}</h2>
            <p className="text-gray-400 text-lg">{t('showcase.subtitle')}</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((item) => (
              <div key={item} className="relative overflow-hidden rounded-lg group cursor-pointer floating-element">
                <img
                  src={`/assets/images/photo${item}.png?w=400&h=500&fit=crop`}
                  alt={`${t('showcase.work')} ${item}`}
                  className="w-full h-64 object-cover transition-transform duration-300 group-hover:scale-110"
                  crossOrigin="anonymous"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-4 left-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <h3 className="text-white font-semibold">{t('showcase.work')} {item}</h3>
                  <p className="text-gray-300 text-sm">{t('showcase.click')}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">{t('cta.title')}</h2>
          <p className="text-gray-300 text-lg mb-8">
            {t('cta.subtitle')}
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/photo-anime">
              <Button className="cyber-button text-lg px-8 py-4">
                <Image className="w-5 h-5 mr-2" />
                {t('nav.photoAnime')}
              </Button>
            </Link>
            <Link to="/ai-comic">
              <Button variant="outline" className="text-lg px-8 py-4 border-cyber-purple text-cyber-purple hover:bg-cyber-purple hover:text-white">
                <BookOpen className="w-5 h-5 mr-2" />
                {t('nav.aiComic')}
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;