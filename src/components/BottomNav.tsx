import React from 'react';
import { motion } from 'framer-motion';

interface BottomNavProps {
  activeTab: 'map' | 'challenges' | 'social';
  setActiveTab: (tab: 'map' | 'challenges' | 'social') => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'map' as const, label: 'Carte', icon: '🗺️' },
    { id: 'challenges' as const, label: 'Défis', icon: '🎯' },
    { id: 'social' as const, label: 'Social', icon: '👥' }
  ];

  return (
    <motion.nav
      initial={{ y: 100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg shadow-2xl border-t border-gray-200 z-50"
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => (
            <motion.button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex flex-col items-center space-y-1 relative"
            >
              {activeTab === tab.id && (
                <motion.div
                  layoutId="activeTab"
                  className="absolute -top-2 left-1/2 transform -translate-x-1/2 w-12 h-1 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full"
                />
              )}
              <motion.span
                animate={{ scale: activeTab === tab.id ? 1.2 : 1 }}
                className="text-2xl"
              >
                {tab.icon}
              </motion.span>
              <span
                className={`text-xs font-semibold ${
                  activeTab === tab.id
                    ? 'text-blue-600'
                    : 'text-gray-500'
                }`}
              >
                {tab.label}
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </motion.nav>
  );
};

export default BottomNav;
