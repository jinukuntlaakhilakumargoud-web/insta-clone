import React, { useState } from 'react';
import { Heart, MessageCircle, Send, Bookmark, MoreHorizontal } from 'lucide-react';
import { Post as PostType } from '../types';

interface PostProps {
  post: PostType;
}

export const Post: React.FC<PostProps> = ({ post }) => {
  const [isLiked, setIsLiked] = useState(post.isLiked);
  const [isSaved, setIsSaved] = useState(post.isSaved);
  const [likesCount, setLikesCount] = useState(post.likes);

  const handleLike = () => {
    if (isLiked) {
      setLikesCount(prev => prev - 1);
    } else {
      setLikesCount(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleSave = () => {
    setIsSaved(!isSaved);
  };

  return (
    <div className="w-full max-w-[470px] mx-auto border-b border-gray-800 pb-4 mb-4 sm:border-b-0">
      {/* Header */}
      <div className="flex items-center justify-between py-3 px-1">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-yellow-400 to-purple-600 p-[2px]">
            <div className="w-full h-full rounded-full border-2 border-black overflow-hidden">
               <img src={post.user.avatar} alt={post.user.username} className="w-full h-full object-cover" />
            </div>
          </div>
          <span className="text-sm font-semibold text-white">{post.user.username}</span>
          {post.user.isVerified && (
             <svg aria-label="Verified" className="ml-1" fill="rgb(0, 149, 246)" height="12" role="img" viewBox="0 0 40 40" width="12"><title>Verified</title><path d="M19.998 3.094 14.638 0l-2.972 5.15H5.432v6.354L0 14.64 3.094 20 0 25.359l5.432 3.137v5.905h5.975L14.638 40l5.36-3.094L25.358 40l3.232-5.6h6.162v-6.01L40 25.359 36.905 20 40 14.641l-5.248-3.03v-6.46h-6.419L25.358 0l-5.36 3.094Zm7.415 11.225 2.254 2.287-11.43 11.5-6.835-6.93 2.244-2.258 4.587 4.681 9.18-9.28Z" fillRule="evenodd"></path></svg>
          )}
          <span className="text-gray-500 text-sm">• {post.timestamp}</span>
        </div>
        <button className="text-white hover:opacity-50 transition">
          <MoreHorizontal size={20} />
        </button>
      </div>

      {/* Image */}
      <div className="w-full bg-gray-900 rounded-[4px] overflow-hidden aspect-square flex items-center justify-center">
        <img 
            src={post.imageUrl} 
            alt="Post content" 
            className="w-full h-full object-cover"
            loading="lazy"
        />
      </div>

      {/* Actions */}
      <div className="py-3 px-1">
        <div className="flex justify-between items-center mb-2">
          <div className="flex gap-4">
            <button onClick={handleLike} className={`hover:opacity-50 transition ${isLiked ? 'text-red-500' : 'text-white'}`}>
              <Heart size={24} fill={isLiked ? 'currentColor' : 'none'} />
            </button>
            <button className="text-white hover:opacity-50 transition">
              <MessageCircle size={24} className="-rotate-90" />
            </button>
            <button className="text-white hover:opacity-50 transition">
              <Send size={24} className="rotate-12" />
            </button>
          </div>
          <button onClick={handleSave} className={`hover:opacity-50 transition ${isSaved ? 'text-white' : 'text-white'}`}>
            <Bookmark size={24} fill={isSaved ? 'currentColor' : 'none'} />
          </button>
        </div>

        {/* Likes */}
        <div className="text-sm font-semibold text-white mb-2">
          {likesCount.toLocaleString()} likes
        </div>

        {/* Caption */}
        <div className="text-sm text-white mb-2">
          <span className="font-semibold mr-2">{post.user.username}</span>
          <span dangerouslySetInnerHTML={{ 
              __html: post.caption.replace(/#(\w+)/g, '<span class="text-blue-400">#$1</span>') 
            }} />
        </div>

        {/* Comments Link */}
        {post.comments.length > 0 && (
          <div className="text-gray-500 text-sm cursor-pointer mb-2">
            View all {post.comments.length} comments
          </div>
        )}

        {/* Add Comment Input */}
        <div className="flex items-center gap-2 mt-2">
            <input 
                type="text" 
                placeholder="Add a comment..." 
                className="bg-transparent text-sm text-white flex-1 focus:outline-none placeholder-gray-500"
            />
            <button className="text-blue-500 text-sm font-semibold hover:text-white">Post</button>
        </div>
      </div>
    </div>
  );
};
