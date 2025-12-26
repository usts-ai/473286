import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface Marker {
  id: number;
  lat: number;
  lng: number;
  type: 'challenge' | 'user' | 'poi';
  title: string;
  image: string;
}

const MapView: React.FC = () => {
  const [selectedMarker, setSelectedMarker] = useState<Marker | null>(null);

  const markers: Marker[] = [
    {
      id: 1,
      lat: 48.8566,
      lng: 2.3522,
      type: 'challenge',
      title: 'Tour Eiffel',
      image: 'https://images.unsplash.com/photo-1511739001486-6bfe516ce843?w=400&h=300&fit=crop'
    },
    {
      id: 2,
      lat: 48.8606,
      lng: 2.3376,
      type: 'challenge',
      title: 'Louvre',
      image: 'https://images.unsplash.com/photo-1591862717719-4266f3c8d0c5?w=400&h=300&fit=crop'
    },
    {
      id: 3,
      lat: 48.8534,
      lng: 2.3488,
      type: 'user',
      title: 'Vous êtes ici',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop'
    },
    {
      id: 4,
      lat: 48.8584,
      lng: 2.2945,
      type: 'poi',
      title: 'Arc de Triomphe',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop'
    }
  ];

  return (
    <div className="relative w-full h-[calc(100vh-280px)] min-h-[500px] bg-gradient-to-br from-green-100 to-blue-100 rounded-t-3xl overflow-hidden shadow-2xl">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1200&h=800&fit=crop')] bg-cover bg-center opacity-30"></div>
      
      <div className="absolute inset-0 p-4">
        {markers.map((marker, index) => (
          <motion.div
            key={marker.id}
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ delay: index * 0.1, type: 'spring', stiffness: 200 }}
            className="absolute"
            style={{
              left: `${(marker.lng - 2.29) * 200}%`,
              top: `${(48.87 - marker.lat) * 200}%`,
            }}
          >
            <motion.button
              whileHover={{ scale: 1.2 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setSelectedMarker(marker)}
              className={`relative ${
                marker.type === 'challenge'
                  ? 'bg-yellow-400'
                  : marker.type === 'user'
                  ? 'bg-blue-500'
                  : 'bg-green-400'
              } w-6 h-6 rounded-full shadow-lg border-2 border-white`}
            >
              <motion.div
                animate={{ scale: [1, 1.5, 1] }}
                transition={{ repeat: Infinity, duration: 2 }}
                className={`absolute inset-0 ${
                  marker.type === 'challenge'
                    ? 'bg-yellow-400'
                    : marker.type === 'user'
                    ? 'bg-blue-500'
                    : 'bg-green-400'
                } rounded-full opacity-50`}
              />
            </motion.button>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedMarker && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="absolute bottom-0 left-0 right-0 bg-white rounded-t-3xl shadow-2xl p-6"
          >
            <button
              onClick={() => setSelectedMarker(null)}
              className="absolute top-4 right-4 text-gray-500 hover:text-gray-700"
            >
              ✕
            </button>
            <div className="mb-4">
              <img
                src={selectedMarker.image}
                alt={selectedMarker.title}
                className="w-full h-48 object-cover rounded-2xl"
              />
            </div>
            <h3 className="text-xl font-bold text-gray-800 mb-2">{selectedMarker.title}</h3>
            <p className="text-gray-600 mb-4">
              {selectedMarker.type === 'challenge'
                ? 'Défi disponible à proximité'
                : selectedMarker.type === 'user'
                ? 'Votre position actuelle'
                : 'Point d\'intérêt'}
            </p>
            {selectedMarker.type === 'challenge' && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg"
              >
                Accepter le défi
              </motion.button>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default MapView;
