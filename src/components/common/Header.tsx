/*
 * @Descripttion: 
 * @version: 1.0.0
 * @Author: liujx@imyfone.cn
 * @Date: 2025-10-27 11:35:48
 * @LastEditors: liujx@imyfone.cn
 * @LastEditTime: 2025-10-27 17:11:19
 */
import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Sparkles } from 'lucide-react';
import routes from '../../routes';
import LanguageSwitch from './LanguageSwitch';
import DownloadSource from './DownloadSource';
import { useLanguage } from '../../contexts/LanguageContext';

const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const navigation = routes.filter(route => route.visible !== false);
  const { t } = useLanguage();

  return (
    <header className="bg-dark-bg/95 backdrop-blur-sm border-b border-cyber-purple/30 sticky top-0 z-50">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-cyber rounded-lg flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold anime-gradient-text">{t('site.title')}</span>
            </Link>
          </div>

          <div className="hidden md:flex items-center space-x-6">
            {navigation.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`px-3 py-2 text-sm font-medium rounded-md transition-colors ${
                  location.pathname === item.path
                    ? 'text-cyber-purple bg-cyber-purple/10'
                    : 'text-gray-300 hover:text-cyber-purple hover:bg-cyber-purple/5'
                }`}
              >
                {t(item.nameKey)}
              </Link>
            ))}
            <DownloadSource />
            <LanguageSwitch />
          </div>

          <div className="md:hidden flex items-center space-x-2">
            <LanguageSwitch />
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-300 hover:text-cyber-purple"
            >
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="md:hidden">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navigation.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`block px-3 py-2 text-base font-medium rounded-md ${
                    location.pathname === item.path
                      ? 'text-cyber-purple bg-cyber-purple/10'
                      : 'text-gray-300 hover:text-cyber-purple hover:bg-cyber-purple/5'
                  }`}
                  onClick={() => setIsMenuOpen(false)}
                >
                  {t(item.nameKey)}
                </Link>
              ))}
              <div className="px-3 py-2">
                <DownloadSource />
              </div>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default Header;