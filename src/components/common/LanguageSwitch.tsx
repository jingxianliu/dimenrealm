import React from 'react';
import { Globe } from 'lucide-react';
import { useLanguage } from '../../contexts/LanguageContext';
import { Button } from '../ui/button';

const LanguageSwitch: React.FC = () => {
  const { language, setLanguage } = useLanguage();

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleLanguage}
      className="border-cyber-purple/30 text-gray-300 hover:text-cyber-purple hover:bg-cyber-purple/10 transition-all duration-300"
    >
      <Globe className="w-4 h-4 mr-2" />
      {language === 'zh' ? 'EN' : '中文'}
    </Button>
  );
};

export default LanguageSwitch;