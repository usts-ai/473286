import React from 'react';
import { motion } from 'framer-motion';

interface ChallengeCardProps {
  id: number;
  title: string;
  description: string;
  progress: number;
  reward: string;
  difficulty: 'Facile' | 'Moyen' | 'Difficile';
}

const ChallengeCard: React.FC<ChallengeCardProps> = ({
  title,
  description,
  progress,
  reward,
  difficulty
}) => {
  const difficultyColors = {
    Facile: 'from-green-400 to-emerald-500',
    Moyen: 'from-yellow-400 to-orange-500',
    Difficile: 'from-red-400 to-pink-500'
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      animate={{ opacity: 1, x: 0 }}
      whileHover={{ scale: 1.02, y: -5 }}
      className="bg-white rounded-2xl shadow-lg p-5 overflow-hidden relative"
    >
      <div className={`absolute top-0 right-0 w-24 h-24 bg-gradient-to-br ${difficultyColors[difficulty]} rounded-full -mr-12 -mt-12 opacity-20`}></div>
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1">
            <h3 className="text-lg font-bold text-gray-800 mb-1">{title}</h3>
            <p className="text-gray-600 text-sm">{description}</p>
          </div>
          <motion.div
            whileHover={{ rotate: 360 }}
            transition={{ duration: 0.5 }}
            className={`px-3 py-1 rounded-full bg-gradient-to-r ${difficultyColors[difficulty]} text-white text-xs font-semibold ml-2`}
          >
            {difficulty}
          </motion.div>
        </div>

        <div className="mb-3">
          <div className="flex justify-between text-xs text-gray-600 mb-1">
            <span>Progression</span>
            <span>{progress}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${progress}%` }}
              transition={{ duration: 0.8, ease: 'easeOut' }}
              className={`h-full bg-gradient-to-r ${difficultyColors[difficulty]} rounded-full`}
            />
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <span className="text-2xl">🎁</span>
            <span className="text-sm font-semibold text-gray-700">{reward}</span>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-xl text-sm font-semibold shadow-md"
          >
            {progress > 0 ? 'Continuer' : 'Commencer'}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default ChallengeCard;
