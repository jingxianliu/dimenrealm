import React from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();
  const { t } = useLanguage();

  return (
    <footer className="bg-dark-bg border-t border-cyber-purple/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-8 h-8 bg-gradient-cyber rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold anime-gradient-text">{t('site.title')}</span>
            </div>
            <p className="text-gray-400 mb-4 max-w-md">
              {t('footer.description')}
            </p>
            <div className="flex items-center text-gray-400">
              <span>{t('footer.made')}</span>
              <Heart className="w-4 h-4 mx-1 text-red-500" />
              <span>{t('footer.for')}</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-4">{t('footer.features')}</h3>
            <ul className="space-y-2 text-gray-400">
              <li><a href="/photo-anime" className="hover:text-cyber-purple transition-colors">{t('nav.photoAnime')}</a></li>
              <li><a href="/ai-comic" className="hover:text-cyber-purple transition-colors">{t('nav.aiComic')}</a></li>
              <li><a href="/" className="hover:text-cyber-purple transition-colors">{t('footer.tutorial')}</a></li>
              <li><a href="/" className="hover:text-cyber-purple transition-colors">{t('footer.contact')}</a></li>
            </ul>
          </div>
        </div>
        
        <div className="border-t border-cyber-purple/30 mt-8 pt-8 text-center text-gray-400">
          <p>@{currentYear} {t('footer.copyright')}</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;