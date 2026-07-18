import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMessageSquare, FiHeart, FiShare2, FiImage, FiSend, FiUser, FiUsers } from 'react-icons/fi';

const initialPosts = [
  {
    id: 1,
    author: 'Sundar P.',
    avatar: 'S',
    time: '2 hours ago',
    content: 'Just tried the new organic pesticide on my tomato crops. Seeing great results already! Anyone else having issues with early blight this season?',
    likes: 24,
    comments: 5,
    isLiked: false,
  },
  {
    id: 2,
    author: 'Anjali D.',
    avatar: 'A',
    time: '5 hours ago',
    content: 'Can someone suggest a good fertilizer for wheat during the vegetative stage? The soil test showed a slight nitrogen deficiency.',
    likes: 12,
    comments: 18,
    isLiked: true,
  },
  {
    id: 3,
    author: 'Rajesh K.',
    avatar: 'R',
    time: '1 day ago',
    content: 'Harvesting season is finally here! Expected yield is looking 15% better than last year thanks to the SmartCrop advisory recommendations. 🙏🌾',
    likes: 89,
    comments: 12,
    isLiked: false,
  }
];

const Community = () => {
  const [posts, setPosts] = useState(initialPosts);
  const [newPostContent, setNewPostContent] = useState('');

  const handlePostSubmit = (e) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    const newPost = {
      id: Date.now(),
      author: 'You (Farmer)',
      avatar: 'Y',
      time: 'Just now',
      content: newPostContent,
      likes: 0,
      comments: 0,
      isLiked: false,
    };

    setPosts([newPost, ...posts]);
    setNewPostContent('');
  };

  const toggleLike = (id) => {
    setPosts(posts.map(post => {
      if (post.id === id) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  return (
    <div className="max-w-3xl mx-auto pb-12">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800 dark:text-white flex items-center gap-2">
          <FiUsers className="text-green-500" /> Farmer Community
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Share experiences, ask questions, and grow together.</p>
      </div>

      {/* Create Post Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700 mb-8"
      >
        <form onSubmit={handlePostSubmit}>
          <div className="flex gap-4">
            <div className="w-12 h-12 rounded-full bg-green-100 dark:bg-green-900 text-green-600 dark:text-green-400 flex items-center justify-center font-bold text-xl flex-shrink-0">
              Y
            </div>
            <div className="flex-1">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Share your farming experience or ask a question..."
                className="w-full bg-gray-50 dark:bg-gray-900 border border-gray-200 dark:border-gray-700 rounded-2xl p-4 focus:outline-none focus:ring-2 focus:ring-green-500 text-gray-800 dark:text-white resize-none h-24"
              ></textarea>
              <div className="flex justify-between items-center mt-4">
                <button type="button" className="text-gray-500 hover:text-green-500 transition-colors p-2 rounded-full hover:bg-green-50 dark:hover:bg-green-900/30">
                  <FiImage size={20} />
                </button>
                <button 
                  type="submit" 
                  disabled={!newPostContent.trim()}
                  className="bg-green-600 hover:bg-green-700 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-2 px-6 rounded-xl transition-colors flex items-center gap-2"
                >
                  <FiSend /> Post
                </button>
              </div>
            </div>
          </div>
        </form>
      </motion.div>

      {/* Feed Section */}
      <div className="space-y-6">
        <AnimatePresence>
          {posts.map(post => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white dark:bg-gray-800 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-700"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-blue-100 dark:bg-blue-900 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold text-xl">
                    {post.avatar}
                  </div>
                  <div>
                    <h4 className="font-bold text-gray-900 dark:text-white">{post.author}</h4>
                    <p className="text-xs text-gray-500 dark:text-gray-400">{post.time}</p>
                  </div>
                </div>
              </div>
              
              <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                {post.content}
              </p>

              <div className="flex items-center justify-between border-t border-gray-100 dark:border-gray-700 pt-4">
                <button 
                  onClick={() => toggleLike(post.id)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl transition-colors ${
                    post.isLiked 
                      ? 'text-red-500 bg-red-50 dark:bg-red-900/30' 
                      : 'text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700'
                  }`}
                >
                  <FiHeart className={post.isLiked ? 'fill-current' : ''} /> {post.likes}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <FiMessageSquare /> {post.comments}
                </button>
                <button className="flex items-center gap-2 px-4 py-2 rounded-xl text-gray-500 hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
                  <FiShare2 /> Share
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Community;
