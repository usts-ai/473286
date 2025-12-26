import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import MapView from '../components/MapView';
import ProgressCard from '../components/ProgressCard';
import ChallengeCard from '../components/ChallengeCard';
import SocialFeed from '../components/SocialFeed';
import BottomNav from '../components/BottomNav';
import Header from '../components/Header';

const HomePage: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'map' | 'challenges' | 'social'>('map');

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-cyan-50">
      <Header />
      
      <main className="pb-20">
        <AnimatePresence mode="wait">
          {activeTab === 'map' && (
            <motion.div
              key="map"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="px-4 pt-4">
                <ProgressCard />
              </div>
              <div className="mt-4">
                <MapView />
              </div>
            </motion.div>
          )}

          {activeTab === 'challenges' && (
            <motion.div
              key="challenges"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="px-4 pt-4"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Défis disponibles</h2>
              <div className="space-y-4">
                <ChallengeCard
                  id={1}
                  title="Explorer Paris"
                  description="Visitez 5 lieux emblématiques de la capitale"
                  progress={60}
                  reward="500 points"
                  difficulty="Moyen"
                />
                <ChallengeCard
                  id={2}
                  title="Randonnée en montagne"
                  description="Parcourez 10 km en altitude"
                  progress={30}
                  reward="750 points"
                  difficulty="Difficile"
                />
                <ChallengeCard
                  id={3}
                  title="Découverte culturelle"
                  description="Visitez 3 musées dans votre région"
                  progress={0}
                  reward="300 points"
                  difficulty="Facile"
                />
              </div>
            </motion.div>
          )}

          {activeTab === 'social' && (
            <motion.div
              key="social"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="px-4 pt-4"
            >
              <h2 className="text-2xl font-bold text-gray-800 mb-4">Activité récente</h2>
              <SocialFeed />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      <BottomNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};

export default HomePage;
