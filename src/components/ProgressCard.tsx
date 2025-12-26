import React from 'react';
import { motion } from 'framer-motion';

const ProgressCard: React.FC = () => {
  const level = 12;
  const xp = 2450;
  const xpNext = 3000;
  const progress = (xp / xpNext) * 100;

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white rounded-3xl shadow-xl p-6 overflow-hidden relative"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-400 to-purple-500 rounded-full -mr-16 -mt-16 opacity-20"></div>
      
      <div className="relative z-10">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-2xl font-bold text-gray-800">Niveau {level}</h2>
            <p className="text-gray-600 text-sm">Explorateur confirmé</p>
          </div>
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ repeat: Infinity, duration: 3 }}
            className="text-4xl"
          >
            🏆
          </motion.div>
        </div>

        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 mb-2">
            <span>{xp} XP</span>
            <span>{xpNext} XP</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 1, ease: 'easeOut' }}
              className="h-full bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full relative"
            >
              <motion.div
                animate={{ x: ['-100%', '100%'] }}
                transition={{ repeat: Infinity, duration: 2, ease: 'linear' }}
                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent"
              />
            </motion.div>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-3 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl"
          >
            <div className="text-2xl mb-1">📍</div>
            <div className="text-lg font-bold text-blue-600">24</div>
            <div className="text-xs text-gray-600">Lieux visités</div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-3 bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl"
          >
            <div className="text-2xl mb-1">✅</div>
            <div className="text-lg font-bold text-purple-600">8</div>
            <div className="text-xs text-gray-600">Défis complétés</div>
          </motion.div>
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-center p-3 bg-gradient-to-br from-pink-50 to-pink-100 rounded-xl"
          >
            <div className="text-2xl mb-1">👥</div>
            <div className="text-lg font-bold text-pink-600">156</div>
            <div className="text-xs text-gray-600">Amis</div>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

export default ProgressCard;
