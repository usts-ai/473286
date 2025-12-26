import React from 'react';
import { motion } from 'framer-motion';

interface SocialPost {
  id: number;
  user: string;
  avatar: string;
  action: string;
  location: string;
  image?: string;
  time: string;
  likes: number;
}

const SocialFeed: React.FC = () => {
  const posts: SocialPost[] = [
    {
      id: 1,
      user: 'Sophie Martin',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop',
      action: 'a complété le défi',
      location: 'Tour Eiffel',
      image: 'https://images.unsplash.com/photo-1511739001486-6bfe516ce843?w=400&h=300&fit=crop',
      time: 'Il y a 2h',
      likes: 24
    },
    {
      id: 2,
      user: 'Thomas Dubois',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop',
      action: 'a découvert un nouveau lieu',
      location: 'Musée du Louvre',
      image: 'https://images.unsplash.com/photo-1591862717719-4266f3c8d0c5?w=400&h=300&fit=crop',
      time: 'Il y a 5h',
      likes: 18
    },
    {
      id: 3,
      user: 'Emma Leroy',
      avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop',
      action: 'a atteint le niveau 15',
      location: '',
      time: 'Il y a 1 jour',
      likes: 42
    },
    {
      id: 4,
      user: 'Lucas Bernard',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop',
      action: 'a partagé une photo',
      location: 'Arc de Triomphe',
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400&h=300&fit=crop',
      time: 'Il y a 2 jours',
      likes: 31
    }
  ];

  return (
    <div className="space-y-4">
      {posts.map((post, index) => (
        <motion.div
          key={post.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.1 }}
          whileHover={{ scale: 1.02 }}
          className="bg-white rounded-2xl shadow-lg p-4 overflow-hidden"
        >
          <div className="flex items-start space-x-3 mb-3">
            <motion.img
              whileHover={{ scale: 1.1 }}
              src={post.avatar}
              alt={post.user}
              className="w-12 h-12 rounded-full object-cover"
            />
            <div className="flex-1">
              <p className="text-sm text-gray-800">
                <span className="font-bold">{post.user}</span> {post.action}
                {post.location && <span className="text-blue-600"> {post.location}</span>}
              </p>
              <p className="text-xs text-gray-500">{post.time}</p>
            </div>
          </div>

          {post.image && (
            <motion.div
              whileHover={{ scale: 1.02 }}
              className="mb-3 rounded-xl overflow-hidden"
            >
              <img
                src={post.image}
                alt={post.location}
                className="w-full h-48 object-cover"
              />
            </motion.div>
          )}

          <div className="flex items-center space-x-4">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors"
            >
              <span className="text-xl">❤️</span>
              <span className="text-sm font-semibold">{post.likes}</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors"
            >
              <span className="text-xl">💬</span>
              <span className="text-sm">Commenter</span>
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              className="flex items-center space-x-2 text-gray-600 hover:text-purple-500 transition-colors"
            >
              <span className="text-xl">🔗</span>
              <span className="text-sm">Partager</span>
            </motion.button>
          </div>
        </motion.div>
      ))}
    </div>
  );
};

export default SocialFeed;
